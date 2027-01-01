"""Testes unitarios do pipeline de dados do SafeStats (sem acesso a rede).

Rodar na raiz do repositorio:
    python -m unittest discover -s tests -v
"""

import copy
import datetime
import os
import sys
import unittest

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if ROOT_DIR not in sys.path:
    sys.path.insert(0, ROOT_DIR)

import atualizar_dados as ad  # noqa: E402
import atualizar_tracking as at  # noqa: E402
import validar_dados as vd  # noqa: E402

NOW = datetime.datetime(2026, 12, 16, 15, 0, 0, tzinfo=datetime.timezone.utc)


def _tracking():
    players = {}
    for i in range(12):
        players[f"jogador {i}"] = {
            "2026-12-15": {"pa": 2.0, "rc": 5},
            "2026-12-10": {"pa": 1.0, "rc": 4},
        }
    return {
        "updated_at": "2026-12-16T11:11:56+00:00",
        "season": "2026-27",
        "fetched_dates": ["2026-12-15"],
        "players": players,
    }


def _schedule():
    games = [
        {
            "id": f"s2627-{i}",
            "eventId": str(401900000 + i),
            "dateBucket": "month",
            "brtDayIso": "2026-12-16",
            "away": "Boston Celtics",
            "home": "Detroit Pistons",
            "awayAbbr": "BOS",
            "homeAbbr": "DET",
            "gameState": "pre",
            "spread": "N/D",
            "spreadNum": None,
            "ou": "N/D",
            "ouNum": None,
        }
        for i in range(3)
    ]
    return {
        "updated_at": "2026-12-16T11:12:00.142877+00:00",
        "season": "2026-27",
        "count": len(games),
        "games": games,
    }


def _trends():
    players = [
        {
            "id": str(1000 + i),
            "name": f"Player {i}",
            "team": "BOS",
            "pos": "G",
            "games": [
                {"eventId": "1", "min": 30, "pts": 20, "reb": 5, "ast": 4},
                {"eventId": "2", "min": 28, "pts": 18, "reb": 4, "ast": 6},
            ],
        }
        for i in range(4)
    ]
    return {
        "updated_at": "2026-12-16T11:12:10.666694+00:00",
        "slate_teams": ["BOS", "DET"],
        "count": len(players),
        "team_outs": {},
        "players": players,
    }


def _news():
    return {
        "updated_at": "2026-12-16T11:12:22.722600+00:00",
        "underdog_count": 1,
        "articles_count": 1,
        "injuries_count": 1,
        "underdog": [{"id": "u1", "headline": "Alerta de lesao"}],
        "articles": [{"id": "a1", "headline": "Noticia NBA", "url": "https://www.espn.com/nba/"}],
        "injuries": [
            {"athleteId": "1", "name": "CJ McCollum", "teamAbbr": "ATL", "sev": "out", "statusRaw": "Out"}
        ],
    }


class ValidarDadosTests(unittest.TestCase):
    def test_parse_iso_datetime(self):
        self.assertEqual(
            vd.parse_iso_datetime("2026-12-16T11:12:22.722600+00:00"),
            datetime.datetime(2026, 12, 16, 11, 12, 22, 722600, tzinfo=datetime.timezone.utc),
        )
        self.assertEqual(
            vd.parse_iso_datetime("2026-12-16T08:00:00-03:00"),
            datetime.datetime(2026, 12, 16, 11, 0, 0, tzinfo=datetime.timezone.utc),
        )
        self.assertEqual(
            vd.parse_iso_datetime("2026-12-16T11:00:00Z"),
            datetime.datetime(2026, 12, 16, 11, 0, 0, tzinfo=datetime.timezone.utc),
        )
        self.assertIsNone(vd.parse_iso_datetime(""))
        self.assertIsNone(vd.parse_iso_datetime("ontem"))

    def test_payloads_validos(self):
        for fname, builder in (
            ("tracking.json", _tracking),
            ("schedule.json", _schedule),
            ("trends.json", _trends),
            ("news.json", _news),
        ):
            with self.subTest(fname=fname):
                self.assertEqual(vd.validate_payload(fname, builder(), now=NOW), [])

    def test_tracking_rejeita_estatistica_nao_numerica(self):
        data = _tracking()
        data["players"]["jogador 0"]["2026-12-15"]["pa"] = "dois"
        errs = vd.validate_payload("tracking.json", data, now=NOW)
        self.assertTrue(any("nao numericos" in e for e in errs), errs)

    def test_tracking_rejeita_valor_negativo(self):
        data = _tracking()
        data["players"]["jogador 0"]["2026-12-15"]["rc"] = -1
        errs = vd.validate_payload("tracking.json", data, now=NOW)
        self.assertTrue(any("negativos" in e for e in errs), errs)

    def test_tracking_rejeita_data_invalida(self):
        data = _tracking()
        data["players"]["jogador 0"]["15/12/2026"] = {"pa": 1, "rc": 1}
        errs = vd.validate_payload("tracking.json", data, now=NOW)
        self.assertTrue(any("data invalida" in e for e in errs), errs)

    def test_schedule_rejeita_jogo_sem_campo_obrigatorio(self):
        data = _schedule()
        del data["games"][0]["homeAbbr"]
        errs = vd.validate_payload("schedule.json", data, now=NOW)
        self.assertTrue(any("homeAbbr" in e for e in errs), errs)

    def test_schedule_rejeita_count_divergente(self):
        data = _schedule()
        data["count"] = 99
        errs = vd.validate_payload("schedule.json", data, now=NOW)
        self.assertTrue(any("count" in e for e in errs), errs)

    def test_schedule_rejeita_id_duplicado(self):
        data = _schedule()
        data["games"][1]["eventId"] = data["games"][0]["eventId"]
        errs = vd.validate_payload("schedule.json", data, now=NOW)
        self.assertTrue(any("duplicado" in e for e in errs), errs)

    def test_trends_rejeita_jogo_sem_estatisticas_numericas(self):
        data = _trends()
        data["players"][0]["games"][0]["pts"] = None
        errs = vd.validate_payload("trends.json", data, now=NOW)
        self.assertTrue(any("estatisticas invalidas" in e for e in errs), errs)

    def test_trends_rejeita_dnp_e_event_duplicado(self):
        data = _trends()
        data["players"][0]["games"][0]["min"] = 0
        errs = vd.validate_payload("trends.json", data, now=NOW)
        self.assertTrue(any("DNP" in e for e in errs), errs)

        data2 = _trends()
        data2["players"][0]["games"][1]["eventId"] = "1"
        errs2 = vd.validate_payload("trends.json", data2, now=NOW)
        self.assertTrue(any("duplicado" in e for e in errs2), errs2)

    def test_news_rejeita_severidade_invalida(self):
        data = _news()
        data["injuries"][0]["sev"] = "talvez"
        errs = vd.validate_payload("news.json", data, now=NOW)
        self.assertTrue(any("sev invalido" in e for e in errs), errs)

    def test_news_rejeita_artigo_sem_headline(self):
        data = _news()
        data["articles"] = [{"id": "a1", "headline": ""}]
        errs = vd.validate_payload("news.json", data, now=NOW)
        self.assertTrue(any("headline" in e for e in errs), errs)

    def test_freshness_rejeita_dados_antigos(self):
        data = _news()
        stale_now = NOW + datetime.timedelta(hours=30)
        errs = vd.validate_payload("news.json", data, now=stale_now)
        self.assertTrue(any("desatualizados" in e for e in errs), errs)

    def test_freshness_aceita_dados_recentes(self):
        data = _news()
        almost_limit = datetime.datetime(2026, 12, 17, 10, 0, 0, tzinfo=datetime.timezone.utc)
        self.assertEqual(vd.validate_payload("news.json", data, now=almost_limit), [])

    def test_updated_at_ausente(self):
        data = _tracking()
        data.pop("updated_at")
        errs = vd.validate_payload("tracking.json", data, now=NOW)
        self.assertTrue(any("updated_at" in e for e in errs), errs)

    def test_estrutura_vazia(self):
        self.assertTrue(vd.validate_payload("tracking.json", {"players": {}}, now=NOW))
        self.assertTrue(vd.validate_payload("schedule.json", {"games": []}, now=NOW))

    def test_payload_nao_e_mutado(self):
        data = _schedule()
        snapshot = copy.deepcopy(data)
        vd.validate_payload("schedule.json", data, now=NOW)
        self.assertEqual(data, snapshot)


class AtualizarDadosHelpersTests(unittest.TestCase):
    def test_norm_name_remove_acentos_e_pontuacao(self):
        self.assertEqual(ad.norm_name("  João  D'Ávila Jr. "), "joao d avila jr")
        self.assertEqual(ad.norm_name(None), "")

    def test_strip_html_remove_tags_e_entidades(self):
        raw = "<p>Lesão <b>no joelho</b> &amp; dúvida</p>\n\n  para hoje"
        self.assertEqual(ad.strip_html(raw), "Lesão no joelho & dúvida para hoje")
        self.assertEqual(ad.strip_html(None), "")

    def test_is_available_athlete(self):
        self.assertTrue(ad.is_available_athlete("Active"))
        self.assertTrue(ad.is_available_athlete("Probable"))
        self.assertTrue(ad.is_available_athlete(""))
        self.assertFalse(ad.is_available_athlete("Out"))
        self.assertFalse(ad.is_available_athlete("Questionable"))
        self.assertFalse(ad.is_available_athlete("Day-To-Day"))

    def test_parse_gamelog_extrai_brt_filtra_dnp_e_deduplica(self):
        names = [
            "minutes",
            "points",
            "totalRebounds",
            "assists",
            "fieldGoalsMade-fieldGoalsAttempted",
            "threePointFieldGoalsMade-threePointFieldGoalsAttempted",
            "freeThrowsMade-freeThrowsAttempted",
            "steals",
            "blocks",
            "turnovers",
            "fouls",
        ]
        data = {
            "names": names,
            "events": {
                "401": {
                    "gameDate": "2026-12-15T02:00Z",
                    "opponent": {"abbreviation": "LAL"},
                    "atVs": "@",
                    "score": "110-105",
                },
                "402": {
                    "gameDate": "2026-12-16T02:00Z",
                    "opponent": {"abbreviation": "BOS"},
                    "atVs": "vs",
                    "score": "99-95",
                },
            },
            "seasonTypes": [
                {
                    "categories": [
                        {
                            "events": [
                                {
                                    "eventId": "401",
                                    "stats": ["34", "28", "7", "5", "10-20", "4-9", "4-4", "2", "1", "3", "2"],
                                },
                                {
                                    "eventId": "401",
                                    "stats": ["34", "28", "7", "5", "10-20", "4-9", "4-4", "2", "1", "3", "2"],
                                },
                                {
                                    "eventId": "402",
                                    "stats": ["0", "0", "0", "0", "0-0", "0-0", "0-0", "0", "0", "0", "0"],
                                },
                            ]
                        }
                    ]
                }
            ],
        }
        games = ad.parse_gamelog(data)
        self.assertEqual(len(games), 1)
        g = games[0]
        self.assertEqual(g["eventId"], "401")
        # 2026-12-15T02:00Z em BRT (-03:00) e 14/12 as 23:00
        self.assertEqual(g["date"], "14/12")
        self.assertEqual(g["opp"], "@ LAL")
        self.assertFalse(g["isHome"])
        self.assertEqual((g["min"], g["pts"], g["reb"], g["ast"]), (34, 28, 7, 5))
        self.assertEqual((g["fgm"], g["fga"], g["tpm"], g["tpa"], g["ftm"], g["fta"]), (10, 20, 4, 9, 4, 4))
        self.assertEqual((g["stl"], g["blk"], g["to"], g["pf"]), (2, 1, 3, 2))
        self.assertFalse(g["ot"])

    def test_parse_espn_event_preserva_abertura_e_null_sem_odds(self):
        base_ev = {
            "id": "401999",
            "date": "2026-12-16T01:00Z",
            "status": {"type": {"state": "pre", "shortDetail": ""}},
            "competitions": [{
                "competitors": [
                    {"homeAway": "away", "team": {"id": "1", "displayName": "Denver Nuggets", "abbreviation": "DEN"}},
                    {"homeAway": "home", "team": {"id": "2", "displayName": "Minnesota Timberwolves", "abbreviation": "MIN"}},
                ],
                "odds": [],
            }],
        }
        g_no_odds = ad.parse_espn_event_compact(base_ev, "2026-12-15", "2026-12-16", "2026-12-15T12:00:00+00:00")
        self.assertIsNone(g_no_odds["spreadNum"])
        self.assertIsNone(g_no_odds["ouNum"])
        self.assertIsNone(g_no_odds["oddsCapturedAt"])

        ev_open = copy.deepcopy(base_ev)
        ev_open["competitions"][0]["odds"] = [{"details": "DEN -1.5", "overUnder": 233.5}]
        g_open = ad.parse_espn_event_compact(ev_open, "2026-12-15", "2026-12-16", "2026-12-15T14:00:00+00:00")
        self.assertEqual(g_open["openSpread"], "DEN -1.5")
        self.assertEqual(g_open["openOuNum"], 233.5)

        ev_close = copy.deepcopy(base_ev)
        ev_close["competitions"][0]["odds"] = [{"details": "DEN -3.5", "overUnder": 237.5}]
        g_close = ad.parse_espn_event_compact(ev_close, "2026-12-15", "2026-12-16", "2026-12-15T23:00:00+00:00", g_open)
        self.assertEqual(g_close["spread"], "DEN -3.5")
        self.assertEqual(g_close["ouNum"], 237.5)
        self.assertEqual(g_close["openSpread"], "DEN -1.5")
        self.assertEqual(g_close["openOuNum"], 233.5)
        self.assertEqual(g_close["openOddsCapturedAt"], "2026-12-15T14:00:00+00:00")

    def test_parse_gamelog_tolera_payload_vazio(self):
        self.assertEqual(ad.parse_gamelog({}), [])

    def test_tracking_parse_optional_int(self):
        self.assertIsNone(at.parse_optional_int(None))
        self.assertIsNone(at.parse_optional_int(""))
        self.assertIsNone(at.parse_optional_int(-2))
        self.assertEqual(at.parse_optional_int("4.6"), 5)
        self.assertEqual(at.parse_optional_int(0), 0)


if __name__ == "__main__":
    unittest.main()

"""Testes estáticos da entrega de Etapa 4. Não substituem testes WebGL manuais."""
import re
import unittest
import wave
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HTML = (ROOT / 'index.html').read_text(encoding='utf-8')
ECS = (ROOT / 'js/componentes.js').read_text(encoding='utf-8')

class EstruturaHTML(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags = []
        self.attributes = []

    def handle_starttag(self, tag, attrs):
        self.tags.append(tag)
        self.attributes.append(dict(attrs))

class CenaEtapa4(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.dom = EstruturaHTML()
        cls.dom.feed(HTML)

    def test_cena_com_rig_e_camera(self):
        self.assertEqual(self.dom.tags.count('a-scene'), 1)
        self.assertIn('rig', [a.get('id') for a in self.dom.attributes])
        self.assertIn('camera-usuario', [a.get('id') for a in self.dom.attributes])

    def test_primitivas_e_grupos(self):
        for tag in ('a-entity','a-box','a-plane','a-cone','a-torus','a-cylinder','a-sphere','a-light'):
            with self.subTest(tag=tag):
                self.assertIn(tag, self.dom.tags)
        for identificador in ('carro','portao','som-ambiente'):
            self.assertIn(identificador, [a.get('id') for a in self.dom.attributes])

    def test_ecs_componentes_e_sistema(self):
        self.assertIn("AFRAME.registerSystem('visita'", ECS)
        for componente in ('locomocao','porta','luminaria','interruptor',
                           'destacar-carro','retirar-pneu','gatilho-proximidade','girar',
                           'ferramenta-feedback','cursor-adaptativo'):
            with self.subTest(componente=componente):
                self.assertIn("AFRAME.registerComponent('"+componente+"'", ECS)

    def test_arquivos_midia(self):
        for name in ('assets/audio/oficina_ambiente.mp3','assets/textures/concreto.webp',
                     'assets/textures/parede.webp'):
            with self.subTest(name=name):
                self.assertTrue((ROOT / name).is_file())
        self.assertGreater((ROOT/'assets/audio/oficina_ambiente.mp3').stat().st_size, 1000)

    def test_som_posicional_e_pbr(self):
        self.assertRegex(HTML, r'sound="src: #som-oficina;[^\"]+positional: true;')
        self.assertIn('metalness:', HTML)
        self.assertIn('roughness:', HTML)
        self.assertIn('src: #textura-piso', HTML)
        self.assertIn('src: #textura-parede', HTML)

    def test_ap1_mapa_interacoes(self):
        for item in ('FERRAMENTAS','ÁREA DE MANUTENÇÃO','zona do elevador',
                     'ferramenta: passe o mouse','portão para abrir/fechar'):
            with self.subTest(item=item):
                self.assertIn(item, HTML)

    def test_documentacao(self):
        for name in ('README.md','docs/ARQUITETURA_ECS.md','docs/MAPA_CENA.md',
                     'docs/TESTES_E_CRITERIOS.md','docs/PUBLICACAO.md', 'docs/RELATORIO_TESTES_ETAPA4.md', 'docs/ROTEIRO_APRESENTACAO.md'):
            self.assertTrue((ROOT / name).is_file())

    def test_novos_componentes_e_ecs(self):
        origem = (ROOT/'js/interacoes-avancadas.js').read_text(encoding='utf8')
        for nome in ('ficha-interativa','manipulavel','teleporte-estacao'):
            self.assertIn("AFRAME.registerComponent('"+nome+"'",origem)
        self.assertIn('monitor-desempenho', (ROOT/'js/desempenho.js').read_text(encoding='utf8'))
        self.assertIn('teste-exportar', HTML)
        self.assertIn('controle-esquerdo', HTML)
        self.assertIn('controle-direito', HTML)

    def test_cinco_estacoes(self):
        for nome in ('entrada','manutencao','ferramentas','estoque','seguranca'):
            self.assertIn('id="estacao-'+nome+'"', HTML)
        self.assertIn('teleporte-estacao=', HTML)
        self.assertIn('raycaster="objects: .clicavel', HTML)

    def test_otimizacao_midia(self):
        self.assertLess((ROOT/'assets/textures/concreto.webp').stat().st_size, 20000)
        self.assertLess((ROOT/'assets/textures/parede.webp').stat().st_size, 10000)
        self.assertLess((ROOT/'assets/audio/oficina_ambiente.mp3').stat().st_size, 110000)
        self.assertNotIn('.png', HTML)
        self.assertNotIn('.wav', HTML)

if __name__ == '__main__':
    unittest.main()

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Switch } from '@/components/ui/switch.jsx'
import { Slider } from '@/components/ui/slider.jsx'
import { 
  Calculator, 
  CreditCard, 
  Server, 
  Percent, 
  Coins, 
  BadgeDollarSign, 
  Users, 
  Bug 
} from 'lucide-react'
import './App.css'

// Helper functions
const round2 = (value) => Math.round(value * 100) / 100
const brl = (value) => `R$ ${round2(value).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

function App() {
  // Estados da aplicação
  const [precoVenda, setPrecoVenda] = useState(499.99)
  const [precoMinimo, setPrecoMinimo] = useState('')
  const [imposto, setImposto] = useState(20)
  const [servidor, setServidor] = useState(45.00)
  const [numPDVs, setNumPDVs] = useState(1)
  const [tefAtivo, setTefAtivo] = useState(true)
  const [numUsuarios, setNumUsuarios] = useState(3)

  // Cálculo do custo SiTef
  const calcularCustoSiTef = (pdvs, tef) => {
    if (!tef) return 0
    
    let custo = 59.16 // 1º PDV
    
    if (pdvs > 1) {
      // 2º ao 4º PDV: +R$ 19,73 cada
      const pdvs2a4 = Math.min(pdvs - 1, 3)
      custo += pdvs2a4 * 19.73
      
      if (pdvs > 4) {
        // 5º ao 10º PDV: +R$ 16,43 cada
        const pdvs5a10 = Math.min(pdvs - 4, 6)
        custo += pdvs5a10 * 16.43
      }
    }
    
    return round2(custo)
  }

  // Cálculo do custo de usuários extras
  const calcularCustoUsuarios = (usuarios) => {
    if (usuarios <= 3) return 0
    return round2((usuarios - 3) * 15.00)
  }

  // Cálculo do preço base
  const calcularPrecoBase = (pdvs, tef) => {
    const base = tef ? 499.99 : 399.99
    const adicional = (pdvs - 1) * 99.99
    return round2(base + adicional)
  }

  // Cálculos principais
  const custoSiTef = calcularCustoSiTef(numPDVs, tefAtivo)
  const custoUsuarios = calcularCustoUsuarios(numUsuarios)
  const lucrobruto = round2(precoVenda - (servidor + custoSiTef + custoUsuarios))
  const impostoValor = round2(precoVenda * (imposto / 100))
  const lucroLiquido = round2(lucrobruto - impostoValor)

  // Cálculos para preço mínimo (se preenchido)
  const precoMinimoNum = parseFloat(precoMinimo) || 0
  const lucroBrutoMin = precoMinimoNum > 0 ? round2(precoMinimoNum - (servidor + custoSiTef + custoUsuarios)) : 0
  const impostoMin = precoMinimoNum > 0 ? round2(precoMinimoNum * (imposto / 100)) : 0
  const lucroLiquidoMin = precoMinimoNum > 0 ? round2(lucroBrutoMin - impostoMin) : 0

  // Presets
  const presets = [
    { label: '1 PDV sem TEF', pdvs: 1, tef: false },
    { label: '1 PDV com TEF', pdvs: 1, tef: true },
    { label: '2 PDVs sem TEF', pdvs: 2, tef: false },
    { label: '2 PDVs com TEF', pdvs: 2, tef: true },
    { label: '3 PDVs sem TEF', pdvs: 3, tef: false },
    { label: '3 PDVs com TEF', pdvs: 3, tef: true },
    { label: '4 PDVs sem TEF', pdvs: 4, tef: false },
    { label: '4 PDVs com TEF', pdvs: 4, tef: true },
    { label: '5 PDVs sem TEF', pdvs: 5, tef: false },
    { label: '5 PDVs com TEF', pdvs: 5, tef: true },
  ]

  const aplicarPreset = (preset) => {
    setNumPDVs(preset.pdvs)
    setTefAtivo(preset.tef)
    setNumUsuarios(3) // Presets sempre com 3 usuários
    setPrecoVenda(calcularPrecoBase(preset.pdvs, preset.tef))
  }

  // Testes rápidos (dev)
  const executarTestes = () => {
    const testes = []
    
    // Teste 1: SiTef para 1 PDV com TEF
    const teste1 = calcularCustoSiTef(1, true)
    testes.push({
      nome: 'SiTef 1 PDV com TEF',
      esperado: 59.16,
      obtido: teste1,
      passou: teste1 === 59.16
    })

    // Teste 2: SiTef para 3 PDVs com TEF
    const teste2 = calcularCustoSiTef(3, true)
    const esperado2 = 59.16 + (2 * 19.73)
    testes.push({
      nome: 'SiTef 3 PDVs com TEF',
      esperado: round2(esperado2),
      obtido: teste2,
      passou: teste2 === round2(esperado2)
    })

    // Teste 3: SiTef para 6 PDVs com TEF
    const teste3 = calcularCustoSiTef(6, true)
    const esperado3 = 59.16 + (3 * 19.73) + (2 * 16.43)
    testes.push({
      nome: 'SiTef 6 PDVs com TEF',
      esperado: round2(esperado3),
      obtido: teste3,
      passou: teste3 === round2(esperado3)
    })

    // Teste 4: SiTef sem TEF
    const teste4 = calcularCustoSiTef(5, false)
    testes.push({
      nome: 'SiTef sem TEF',
      esperado: 0,
      obtido: teste4,
      passou: teste4 === 0
    })

    // Teste 5: Preço base 1 PDV com TEF
    const teste5 = calcularPrecoBase(1, true)
    testes.push({
      nome: 'Preço base 1 PDV com TEF',
      esperado: 499.99,
      obtido: teste5,
      passou: teste5 === 499.99
    })

    // Teste 6: Preço base 3 PDVs sem TEF
    const teste6 = calcularPrecoBase(3, false)
    const esperado6 = 399.99 + (2 * 99.99)
    testes.push({
      nome: 'Preço base 3 PDVs sem TEF',
      esperado: round2(esperado6),
      obtido: teste6,
      passou: teste6 === round2(esperado6)
    })

    // Teste 7: Usuários extras (3 usuários = sem custo)
    const teste7 = calcularCustoUsuarios(3)
    testes.push({
      nome: 'Usuários extras (3 usuários)',
      esperado: 0,
      obtido: teste7,
      passou: teste7 === 0
    })

    // Teste 8: Usuários extras (5 usuários = 2 extras)
    const teste8 = calcularCustoUsuarios(5)
    testes.push({
      nome: 'Usuários extras (5 usuários)',
      esperado: 30.00,
      obtido: teste8,
      passou: teste8 === 30.00
    })

    return testes
  }

  const resultadosTestes = executarTestes()

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Cabeçalho */}
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2 text-2xl">
              <Calculator className="h-8 w-8" />
              Calculadora Logus Smart - PDV + TEF
            </CardTitle>
          </CardHeader>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Configurações */}
          <div className="space-y-6">
            {/* Preços */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BadgeDollarSign className="h-5 w-5" />
                  Preços
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="preco-venda">Preço de venda</Label>
                  <Input
                    id="preco-venda"
                    type="number"
                    step="0.01"
                    value={precoVenda}
                    onChange={(e) => setPrecoVenda(parseFloat(e.target.value) || 0)}
                    className="bg-yellow-100 border-yellow-300 focus:border-yellow-500"
                  />
                </div>
                <div>
                  <Label htmlFor="preco-minimo">Preço mínimo (opcional)</Label>
                  <Input
                    id="preco-minimo"
                    type="number"
                    step="0.01"
                    value={precoMinimo}
                    onChange={(e) => setPrecoMinimo(e.target.value)}
                    className="bg-orange-100 border-orange-300 focus:border-orange-500"
                    placeholder="Deixe vazio se não aplicável"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Configurações */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Server className="h-5 w-5" />
                  Configurações
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="imposto">Imposto (%)</Label>
                  <div className="flex items-center gap-2">
                    <Slider
                      value={[imposto]}
                      onValueChange={(value) => setImposto(value[0])}
                      max={50}
                      step={1}
                      className="flex-1"
                    />
                    <span className="w-12 text-sm">{imposto}%</span>
                  </div>
                </div>
                <div>
                  <Label htmlFor="servidor">Servidor/AWS (R$)</Label>
                  <Input
                    id="servidor"
                    type="number"
                    step="0.01"
                    value={servidor}
                    onChange={(e) => setServidor(parseFloat(e.target.value) || 0)}
                  />
                </div>
                <div>
                  <Label htmlFor="pdvs">Número de PDVs</Label>
                  <div className="flex items-center gap-2">
                    <Slider
                      value={[numPDVs]}
                      onValueChange={(value) => setNumPDVs(value[0])}
                      min={1}
                      max={10}
                      step={1}
                      className="flex-1"
                    />
                    <span className="w-8 text-sm">{numPDVs}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="tef" className="flex items-center gap-2">
                    <CreditCard className="h-4 w-4" />
                    TEF (SiTef) ativo
                  </Label>
                  <Switch
                    id="tef"
                    checked={tefAtivo}
                    onCheckedChange={setTefAtivo}
                  />
                </div>
                <div>
                  <Label htmlFor="usuarios">Usuários de retaguarda</Label>
                  <div className="flex items-center gap-2">
                    <Slider
                      value={[numUsuarios]}
                      onValueChange={(value) => setNumUsuarios(value[0])}
                      min={1}
                      max={10}
                      step={1}
                      className="flex-1"
                    />
                    <span className="w-8 text-sm">{numUsuarios}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Até 3 inclusos. Usuário adicional: +R$ 79,99 no preço
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Presets */}
            <Card>
              <CardHeader>
                <CardTitle>Cenários Rápidos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  {presets.map((preset, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => aplicarPreset(preset)}
                      className="text-xs"
                    >
                      {preset.label}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Resultados */}
          <div className="space-y-6">
            {/* Cálculos principais */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Coins className="h-5 w-5" />
                  Cálculos
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span>Preço de venda:</span>
                  <span className="font-semibold">{brl(precoVenda)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Servidor/AWS:</span>
                  <span>{brl(servidor)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Custo SiTef:</span>
                  <span>{brl(custoSiTef)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Custo usuários extras:</span>
                  <span>{brl(custoUsuarios)}</span>
                </div>
                <hr />
                <div className="flex justify-between">
                  <span>Lucro bruto:</span>
                  <span className="font-semibold">{brl(lucrobruto)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Imposto ({imposto}%):</span>
                  <span>{brl(impostoValor)}</span>
                </div>
              </CardContent>
            </Card>

            {/* Lucro líquido */}
            <Card className="bg-green-50 border-green-200">
              <CardHeader>
                <CardTitle className="text-green-800">Lucro Líquido</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-800">
                  {brl(lucroLiquido)}
                </div>
              </CardContent>
            </Card>

            {/* Cenário com preço mínimo */}
            {precoMinimo && precoMinimoNum > 0 && (
              <Card className="bg-red-50 border-red-200">
                <CardHeader>
                  <CardTitle className="text-red-800">Cenário com preço mínimo</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span>Preço mínimo:</span>
                    <span className="font-semibold">{brl(precoMinimoNum)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Lucro bruto (mín.):</span>
                    <span>{brl(lucroBrutoMin)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Imposto (mín.):</span>
                    <span>{brl(impostoMin)}</span>
                  </div>
                  <hr />
                  <div className="text-2xl font-bold text-red-800">
                    Lucro líquido (mín.): {brl(lucroLiquidoMin)}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Testes rápidos (dev) */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bug className="h-5 w-5" />
                  Testes rápidos (dev)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  {resultadosTestes.map((teste, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span>{teste.nome}:</span>
                      <span className={`font-mono ${teste.passou ? 'text-green-600' : 'text-red-600'}`}>
                        {teste.passou ? '✅' : '❌'} 
                        {brl(teste.esperado)} vs {brl(teste.obtido)}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App


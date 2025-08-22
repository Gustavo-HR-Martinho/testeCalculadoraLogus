# Calculadora Logus Smart - PDV + TEF

Uma calculadora profissional para cálculo de custos e vendas do sistema Logus Smart, desenvolvida em React com Tailwind CSS e shadcn/ui.

## 🚀 Funcionalidades

### ✅ Cálculos Implementados
- **Preço base**: R$ 399,99 (sem TEF) ou R$ 499,99 (com TEF)
- **PDVs adicionais**: +R$ 99,99 por PDV além do primeiro
- **Custo SiTef** (quando TEF ativo):
  - 1º PDV: R$ 59,16
  - 2º ao 4º PDV: +R$ 19,73 cada
  - 5º ao 10º PDV: +R$ 16,43 cada
- **Usuários de retaguarda**: 
  - Até 3 inclusos (sem custo)
  - Usuário adicional: +R$ 79,99 no preço, +R$ 15,00 no custo
- **Imposto**: Aplicado sobre o preço de venda (padrão 20%)
- **Servidor/AWS**: Custo fixo editável (padrão R$ 45,00)

### 🎨 Interface
- **Preço de venda**: Campo com fundo amarelo
- **Preço mínimo**: Campo com fundo laranja (opcional)
- **Lucro líquido**: Card verde destacado
- **Cenário preço mínimo**: Card vermelho (quando preenchido)
- **Controles interativos**: Sliders para PDVs, usuários e imposto
- **Switch TEF**: Ativa/desativa funcionalidade TEF
- **Presets rápidos**: 10 cenários pré-configurados (1-5 PDVs, com/sem TEF)

### 🧪 Testes Automatizados
- 8 testes de verificação em tempo real
- Validação de cálculos SiTef por faixas
- Verificação de preços base
- Teste de usuários extras
- Todos os testes passando ✅

## 🛠️ Tecnologias Utilizadas

- **React 18** - Framework JavaScript
- **Tailwind CSS** - Estilização
- **shadcn/ui** - Componentes UI
- **Lucide React** - Ícones
- **Vite** - Build tool
- **pnpm** - Gerenciador de pacotes

## 📦 Como Executar

### Pré-requisitos
- Node.js 18+ 
- pnpm (ou npm/yarn)

### Instalação e Execução

1. **Clone/baixe o projeto**
   ```bash
   cd calculadora-logus
   ```

2. **Instale as dependências**
   ```bash
   pnpm install
   ```

3. **Execute o servidor de desenvolvimento**
   ```bash
   pnpm run dev
   ```

4. **Acesse no navegador**
   ```
   http://localhost:5173
   ```

### Scripts Disponíveis

```bash
pnpm run dev      # Servidor de desenvolvimento
pnpm run build    # Build para produção
pnpm run preview  # Preview do build
pnpm run lint     # Verificação de código
```

## 📋 Regras de Negócio

### Cálculo de Custos
```
Lucro Bruto = Preço de Venda - (Servidor + Custo SiTef + Custo Usuários Extras)
Imposto = Preço de Venda × (Taxa %)
Lucro Líquido = Lucro Bruto - Imposto
```

### Limites do Sistema
- **PDVs**: 1 a 10
- **Usuários**: 1 a 10 (até 3 inclusos)
- **Imposto**: 0% a 50%
- **SiTef**: Limitado a 10 PDVs

### Presets Disponíveis
- 1 PDV sem/com TEF
- 2 PDVs sem/com TEF  
- 3 PDVs sem/com TEF
- 4 PDVs sem/com TEF
- 5 PDVs sem/com TEF

## 🎯 Funcionalidades Especiais

### Cenário com Preço Mínimo
Quando preenchido, exibe cálculos paralelos em card vermelho com:
- Preço mínimo
- Lucro bruto (mín.)
- Imposto (mín.)
- Lucro líquido (mín.)

### Formatação Brasileira
- Valores em Real (R$)
- Separador de milhares
- 2 casas decimais
- Localização pt-BR

### Responsividade
- Layout adaptativo desktop/mobile
- Grid responsivo
- Componentes otimizados para touch

## 🔧 Estrutura do Projeto

```
calculadora-logus/
├── public/
├── src/
│   ├── components/ui/     # Componentes shadcn/ui
│   ├── App.jsx           # Componente principal
│   ├── App.css           # Estilos customizados
│   └── main.jsx          # Entry point
├── package.json
└── README.md
```

## ✨ Destaques Técnicos

- **Componentização**: Uso de componentes shadcn/ui
- **Estado reativo**: React hooks para gerenciamento
- **Cálculos em tempo real**: Atualizações instantâneas
- **Validação automática**: Testes integrados
- **Performance**: Otimizado com Vite
- **Acessibilidade**: Labels e controles adequados

---

**Desenvolvido seguindo as especificações técnicas do Logus Smart**  
**Versão**: 1.0.0  
**Status**: ✅ Todos os testes passando


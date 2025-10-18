# Organização de Imagens - NEI Telas

## 📁 Estrutura de Pastas

```
img/
├── portfolio/          # Fotos dos trabalhos realizados
├── servicos/          # Imagens dos tipos de serviços
├── clientes/          # Fotos de clientes (depoimentos)
└── empresa/           # Fotos da equipe e empresa
```

## 📸 Tipos de Imagens Necessárias

### 🏆 Portfolio (`/img/portfolio/`)
**Fotos dos trabalhos realizados:**
- janela-apartamento-01.jpg
- janela-apartamento-02.jpg
- sacada-casa-01.jpg
- sacada-casa-02.jpg
- escada-residencial-01.jpg
- piscina-condominio-01.jpg
- quadra-esportiva-01.jpg
- mosquiteiro-casa-01.jpg

**Formato recomendado:**
- Dimensões: 800x600px ou superior
- Formato: JPG ou WebP
- Qualidade: Alta (baixo compression)
- Mostrar antes/depois quando possível

### 🛡️ Serviços (`/img/servicos/`)
**Imagens representativas de cada serviço:**
- rede-janela-hero.jpg
- rede-sacada-hero.jpg
- rede-escada-hero.jpg
- rede-piscina-hero.jpg
- rede-quadra-hero.jpg
- tela-mosquiteiro-hero.jpg

**Formato recomendado:**
- Dimensões: 1200x800px
- Formato: JPG ou WebP
- Qualidade: Alta
- Foco no produto/instalação

### 👥 Clientes (`/img/clientes/`)
**Fotos para depoimentos (quando autorizado):**
- cliente-maria-silva.jpg
- cliente-joao-santos.jpg
- cliente-ana-oliveira.jpg

**Formato recomendado:**
- Dimensões: 150x150px (quadrado)
- Formato: JPG
- Tratamento: Recorte circular será aplicado via CSS

### 🏢 Empresa (`/img/empresa/`)
**Fotos da equipe e trabalho:**
- lucas-fundador.jpg
- equipe-instalacao.jpg
- van-empresa.jpg
- ferramentas-trabalho.jpg

## 🖼️ Otimização de Imagens

### 📏 Redimensionamento
```bash
# Usar ferramentas como:
- TinyPNG.com (online)
- ImageOptim (Mac)
- RIOT (Windows)
- GIMP (gratuito, multiplataforma)
```

### 💡 Dicas de Qualidade
1. **Resolução mínima**: 800px na menor dimensão
2. **Formato**: JPG para fotos, PNG para logos/ícones
3. **Compressão**: 80-90% qualidade para web
4. **Tamanho arquivo**: Máximo 500KB por imagem

## 📱 Imagens Responsivas

As imagens serão automaticamente responsivas através do CSS:

```css
img {
  max-width: 100%;
  height: auto;
}
```

## 🔧 Como Adicionar Imagens

### 1. **Upload das Imagens**
- Faça upload das imagens nas pastas correspondentes
- Use nomes descritivos (ex: `rede-janela-apartamento-centro.jpg`)

### 2. **Atualizar HTML**
- Edite os arquivos HTML para referenciar as imagens reais
- Exemplo no `portfolio.html`:

```html
<!-- Substituir -->
<img src="https://via.placeholder.com/400x300" alt="Rede de proteção">

<!-- Por -->
<img src="img/portfolio/janela-apartamento-01.jpg" alt="Rede de proteção em janela de apartamento">
```

### 3. **Alt Text (Acessibilidade)**
Sempre inclua descrições detalhadas:
```html
<img src="img/portfolio/sacada-casa-01.jpg" 
     alt="Rede de proteção instalada em sacada de casa residencial com acabamento discreto">
```

## 🎯 Prioridades de Imagens

### 📈 Alta Prioridade (Implementar primeiro):
1. **Hero da página inicial** - Imagem principal impactante
2. **Portfolio principal** - 6-8 melhores trabalhos
3. **Serviços em destaque** - 1 imagem por tipo de serviço

### 📊 Média Prioridade:
1. **Galeria completa** - Todos os trabalhos disponíveis
2. **Depoimentos com fotos** - Clientes que autorizaram
3. **Processo de instalação** - Fotos do trabalho sendo feito

### 📋 Baixa Prioridade:
1. **Equipe e empresa** - Fotos institucionais
2. **Materiais e ferramentas** - Detalhes técnicos
3. **Certificações** - Documentos e premiações

## 🚀 Próximos Passos

1. **Coleta**: Reunir fotos existentes dos trabalhos
2. **Seleção**: Escolher as melhores imagens
3. **Tratamento**: Redimensionar e otimizar
4. **Upload**: Organizar nas pastas corretas
5. **Atualização**: Modificar HTML para usar imagens reais

---

**Dica**: Comece com 3-4 imagens de qualidade em cada categoria. É melhor ter poucas imagens excelentes do que muitas imagens medianas!
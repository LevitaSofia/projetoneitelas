# 📝 Instruções para Adicionar o Logo da NEI Telas

## 🎯 O que foi feito

✅ **Atualizações realizadas:**
- Criada pasta `img/logo/` para organizar os logos
- Atualizado CSS com estilos para logo em imagem
- Modificado HTML de todas as páginas para usar logo em imagem
- Configurado tamanho responsivo do logo

## 📂 Como adicionar o logo

### 1. **Salvar a imagem do logo**
- Salve a imagem do logo como: `img/logo/nei-telas-logo.png`
- **Formatos recomendados:** PNG (com transparência) ou SVG
- **Dimensões ideais:** 400x400px ou superior (proporção quadrada/retangular)

### 2. **Formatos alternativos (opcionais)**
Você pode salvar em múltiplos formatos:
```
img/logo/
├── nei-telas-logo.png      # Versão principal (PNG com transparência)
├── nei-telas-logo.svg      # Versão vetorial (opcional)
├── nei-telas-logo-dark.png # Versão para fundos escuros (opcional)
└── nei-telas-logo-white.png # Versão branca (opcional)
```

### 3. **Favicon e ícones do site**
Para completar a identidade visual, criar também:
```
img/
├── favicon.ico             # 16x16px e 32x32px
├── apple-touch-icon.png    # 180x180px
├── icon-192x192.png        # Para PWA
└── icon-512x512.png        # Para PWA
```

## 🎨 Configurações do Logo

### **Tamanho atual configurado:**
- **Altura:** 45px (no header)
- **Largura:** Automática (mantém proporção)
- **Largura máxima:** 180px

### **Responsividade:**
- Desktop: 45px de altura
- Mobile: Automático (ajusta conforme tela)

## 🔧 Ajustar tamanho (se necessário)

Se precisar ajustar o tamanho do logo, edite no arquivo `styles.css`:

```css
.logo-img {
  height: 45px;        /* Altura do logo */
  width: auto;         /* Largura automática */
  max-width: 180px;    /* Largura máxima */
  object-fit: contain; /* Mantém proporção */
}
```

### **Para logos muito largos:**
```css
.logo-img {
  height: 40px;     /* Diminuir altura */
  max-width: 200px; /* Aumentar largura máxima */
}
```

### **Para logos muito altos:**
```css
.logo-img {
  height: 50px;     /* Aumentar altura */
  max-width: 160px; /* Diminuir largura máxima */
}
```

## 📱 Logo responsivo avançado (opcional)

Para ter logos diferentes em dispositivos diferentes:

```css
.logo-img {
  height: 45px;
  width: auto;
}

/* Mobile - logo menor */
@media (max-width: 768px) {
  .logo-img {
    height: 35px;
    max-width: 140px;
  }
}

/* Desktop grande - logo maior */
@media (min-width: 1200px) {
  .logo-img {
    height: 50px;
    max-width: 200px;
  }
}
```

## 🌙 Logo para tema escuro (futuro)

Se futuramente quiser implementar tema escuro:

```css
/* Tema escuro */
@media (prefers-color-scheme: dark) {
  .logo-img {
    filter: brightness(0) invert(1); /* Inverte cores */
    /* OU trocar por logo branco: */
    /* content: url('img/logo/nei-telas-logo-white.png'); */
  }
}
```

## ✅ Verificação

Após adicionar o logo, verificar:

1. **Logo aparece em todas as páginas**
2. **Proporção mantida (não distorcido)**
3. **Tamanho adequado em mobile e desktop**
4. **Qualidade da imagem boa (não pixelizada)**
5. **Carregamento rápido**

## 🚀 Próximos passos

1. **Salvar o logo** na pasta `img/logo/nei-telas-logo.png`
2. **Testar o site** para verificar se o logo aparece corretamente
3. **Criar favicons** usando o logo da empresa
4. **Atualizar meta tags** Open Graph com logo da empresa

---

**Nota:** O código já está pronto! Só precisa adicionar a imagem do logo na pasta correta e o site ficará completo com a identidade visual da NEI Telas! 🎉
# Vue_JS

## Font `Caveat Brush`
### 1. Intégration directe via l'URL Google Fonts (recommandé)
```css
@import url('https://fonts.googleapis.com/css2?family=Caveat+Brush&display=swap');
```
ou dans le `<head>` du HTML
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Caveat+Brush&display=swap" rel="stylesheet">
```
### 2. Utilisation directe de la règle `@font-face` fournie
```css
@font-face {
  font-family: 'Caveat Brush';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url(https://gstatic.com) format('truetype');
}
```
### 3. Application de la police en CSS
```css
body {
  font-family: 'Caveat Brush', cursive;
}
```

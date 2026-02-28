# Design System 2026 - Glassmorphism Liquide

## Vue d'ensemble

Ce portfolio utilise un design system moderne de 2026 basé sur le **glassmorphism liquide** avec des animations organiques et une palette de couleurs sophistiquée.

## Palette de Couleurs (HSL Variables)

### Plum Noir (Fond principal)
- **950**: `280 20% 4%` - Fond le plus sombre
- **900**: `280 15% 8%` - Fond sombre
- **800**: `280 12% 12%` - Fond moyen
- **50**: `280 20% 98%` - Texte clair

### Jade (Accent vert émeraude)
- **500**: `160 55% 45%` - Couleur principale
- **400**: `160 60% 60%` - Couleur hover
- **300**: `160 70% 75%` - Couleur light

### Persimmon (Orange vibrant)
- **500**: `15 75% 50%` - Couleur principale
- **400**: `15 80% 65%` - Couleur hover
- **300**: `15 85% 80%` - Couleur light

## Glassmorphism

### Classes utilitaires

```css
.glass
  - backdrop-blur: 24px
  - background: rgba(255, 255, 255, 0.05)
  - border: 1px solid rgba(255, 255, 255, 0.1)

.glass-strong
  - backdrop-blur: 32px
  - background: rgba(255, 255, 255, 0.08)
  - border: 1px solid rgba(255, 255, 255, 0.15)

.glass-jade
  - backdrop-blur: 24px
  - background: hsla(jade-500, 0.1)
  - border: 1px solid hsla(jade-400, 0.2)

.glass-persimmon
  - backdrop-blur: 24px
  - background: hsla(persimmon-500, 0.1)
  - border: 1px solid hsla(persimmon-400, 0.2)
```

### Ombres

```css
.shadow-glass
  - box-shadow avec blur et inset highlight

.shadow-glass-strong
  - Ombres plus prononcées pour la profondeur
```

## Animations & Transitions

### Spring Configuration (Effet Liquide)

```typescript
const liquidSpring = {
  type: "spring",
  stiffness: 300,
  damping: 30,
  mass: 0.5,
};
```

### Easing Functions

- **Entrance**: `[0.22, 1, 0.36, 1]` - Easing organique pour les entrées
- **Hover**: Spring avec stiffness élevée pour un effet rebond

### Types d'animations

1. **Staggered Text**: Texte qui apparaît progressivement
2. **Blur to Focus**: Éléments qui passent de flou à net
3. **Scale & Rotate**: Transformations organiques au hover
4. **Mesh Gradient**: Arrière-plan animé avec gradients radiaux
5. **Floating Elements**: Éléments qui flottent doucement

## Composants

### Navigation
- Glassmorphism avec backdrop-blur
- Animation d'entrée depuis le haut
- Hover effects avec scale et rotate
- Mobile menu avec transitions fluides

### Hero
- Mesh gradient animé en arrière-plan
- Effet parallax basé sur la position de la souris
- Text avec gradient animé
- Boutons avec effet liquide

### Cards (Services, Portfolio)
- Glassmorphism avec bordure translucide
- Hover: scale, translateY, et rotation subtile
- Gradient background animé au hover
- Shadow-glass pour la profondeur

### Form (Contact)
- Inputs avec glassmorphism
- Focus ring avec couleur jade
- Animations d'erreur fluides
- Success message avec animation d'entrée

## Icônes

- **Library**: Lucide React
- **Stroke Width**: 1.5 (ultra-fines)
- **Couleur**: Jade-400 ou Persimmon-400 selon le contexte

## Responsive Design

- **Mobile-first**: Design optimisé pour mobile
- **Breakpoints**: sm (640px), md (768px), lg (1024px)
- **Navigation**: Menu hamburger sur mobile, navigation horizontale sur desktop

## Performance

- **Lazy Loading**: Images chargées à la demande
- **Code Splitting**: Composants chargés dynamiquement
- **Optimized Animations**: Utilisation de `will-change` et `transform` pour GPU acceleration
- **Backdrop Filter**: Utilisé avec parcimonie pour éviter les problèmes de performance

## Accessibilité

- **Contrast**: Ratio de contraste WCAG AA respecté
- **Focus States**: Indicateurs de focus visibles
- **ARIA Labels**: Labels appropriés pour les éléments interactifs
- **Keyboard Navigation**: Navigation complète au clavier

## Personnalisation

Pour ajuster la palette de couleurs, modifiez les variables HSL dans `app/globals.css`:

```css
:root {
  --jade-500: 160 55% 45%; /* Ajustez ces valeurs */
  --persimmon-500: 15 75% 50%;
  --plum-noir-950: 280 20% 4%;
}
```

Les changements se propageront automatiquement à tous les composants grâce au système de variables CSS.

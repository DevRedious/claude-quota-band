<div align="center">
  <img src=".claude-plugin/icon.png" alt="quota-band logo" width="200">

  <p align="center">
    <img src="https://img.shields.io/badge/Claude%20Code-plugin-D97757?logo=claude&logoColor=white" alt="Claude Code plugin">
    <img src="https://img.shields.io/badge/TypeScript-TSX-3178C6?logo=typescript&logoColor=white" alt="TypeScript (TSX)">
    <img src="https://img.shields.io/badge/version-0.1.0-555555" alt="version 0.1.0">
    <img src="https://img.shields.io/badge/licence-MIT-555555" alt="licence MIT">
  </p>

  <p align="center">
    <img src="https://img.shields.io/badge/%3C%2070%25-%2330D158-30D158" alt="vert : sous 70 %">
    <img src="https://img.shields.io/badge/70%E2%80%9390%25-%23FF9F0A-FF9F0A" alt="orange : 70 à 90 %">
    <img src="https://img.shields.io/badge/%E2%89%A5%2090%25-%23FF453A-FF453A" alt="rouge : 90 % et plus">
  </p>

  <p align="center">
    <i>Bandeau au-dessus du chat : quotas 5 h et 7 jours avec barres de progression.</i><br>
    Dépôt  <a href="https://github.com/DevRedious/claude-quota-band">DevRedious/claude-quota-band</a>
  </p>
</div>

---

Un bandeau fin au-dessus de la zone de saisie de Claude Code qui affiche, sur une seule ligne, l'utilisation de vos quotas : la session de 5 heures et la semaine (plus les limites par modèle quand elles existent). Chaque quota a une barre de progression fine — verte tant qu'on est loin de la limite, orange à partir de 70 %, rouge à partir de 90 % — suivie du pourcentage et du temps restant avant la réinitialisation. Les chiffres se mettent à jour à chaque réponse du modèle. La commande `/quotas` masque ou réaffiche le bandeau.

![Aperçu du bandeau quota-band au-dessus de la zone de saisie](docs/apercu.png)

*Aperçu du rendu dans l'application de bureau (valeurs d'exemple).*

## Installation

### Application Claude Desktop

1. Ouvrez une conversation dans l'onglet **Code**.
2. Cliquez sur **+** à côté de la zone de saisie, puis sur **Plugins**.
3. Cliquez sur **Add marketplace** et saisissez `DevRedious/claude-quota-band`.
4. Cliquez sur **Add plugin** et choisissez **quota-band**.

Le bandeau apparaît au-dessus de la zone de saisie dès la première réponse du modèle.

> Dans les sessions de l'onglet Code, la commande `/plugin` n'est pas disponible : passez par le menu ci-dessus, ou installez le plugin depuis un terminal (voir plus bas). Un plugin installé depuis le terminal avec la portée « user » se charge aussi dans l'application.

### Claude Code (terminal)

Dans une session Claude Code :

```
/plugin install quota-band --marketplace DevRedious/claude-quota-band
```

Répondez `y` pour ajouter la marketplace, puis choisissez la portée (« user » recommandé).

Ou directement depuis un shell :

```
claude plugin install quota-band --marketplace DevRedious/claude-quota-band
```

### Utilisation

- `/quotas` masque ou réaffiche le bandeau.
- Les quotas ne s'affichent qu'avec un abonnement Claude (Pro / Max) ; le bandeau attend la première réponse du modèle pour avoir des chiffres.

## Licence

MIT — voir [LICENSE](LICENSE).

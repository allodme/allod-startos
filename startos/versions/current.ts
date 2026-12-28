import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.8.5:1',
  releaseNotes: {
    en_US:
      'Allod 0.8.5: your own Bitcoin Core node is tested before it is saved; the network map uses the Bitcoin node chosen in Settings; canceling an unpaid hold invoice completes once it expires; apps get their transaction list even when it is large. This update restarts the Lightning node.',
    es_ES:
      'Allod 0.8.5: tu propio nodo Bitcoin Core se comprueba antes de guardarlo; el mapa de la red usa el nodo Bitcoin elegido en Ajustes; cancelar una factura retenida sin pagar se completa cuando caduca; las aplicaciones reciben su lista de transacciones aunque sea grande. Esta actualización reinicia el nodo Lightning.',
    de_DE:
      'Allod 0.8.5: der eigene Bitcoin-Core-Server wird vor dem Speichern geprüft; die Netzwerkkarte nutzt den in den Einstellungen gewählten Bitcoin-Server; das Abbrechen einer unbezahlten Hold-Rechnung wird abgeschlossen, sobald sie abläuft; Apps erhalten ihre Transaktionsliste auch dann, wenn sie groß ist. Dieses Update startet den Lightning-Knoten neu.',
    pl_PL:
      'Allod 0.8.5: własny węzeł Bitcoin Core jest sprawdzany przed zapisaniem; mapa sieci używa węzła Bitcoin wybranego w ustawieniach; anulowanie nieopłaconej faktury hold kończy się po jej wygaśnięciu; aplikacje otrzymują listę transakcji, nawet gdy jest duża. Ta aktualizacja restartuje węzeł Lightning.',
    fr_FR:
      'Allod 0.8.5 : votre propre nœud Bitcoin Core est testé avant d’être enregistré ; la carte du réseau utilise le nœud Bitcoin choisi dans les réglages ; l’annulation d’une facture « hold » impayée aboutit à son expiration ; les applications reçoivent leur liste de transactions même lorsqu’elle est longue. Cette mise à jour redémarre le nœud Lightning.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})

import React from 'react'

import { Card, CardHeader } from '@mui/material'

import type { SessionType } from '../../types/transaction.types'

interface SessionInfoProps {
  session: SessionType
}

export const SessionInfo: React.FC<SessionInfoProps> = ({ session }) => {
  return (
    <Card sx={{ mb: 3 }}>
      <CardHeader
        title={`Session: ${session.libelle}`}
        subheader={`${session.etat} - ${session.dateOuverture} à ${session.heure} - Caissier: ${session.caissier} - Dépôt: ${session.depotNom}`}
      />
    </Card>
  )
}

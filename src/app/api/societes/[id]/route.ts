import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

import { db } from '@/fake-db/pages/societes/societes'
import { cleanPhoneNumbers, validateSociete } from '@/utils/societeUtils'
import type { SocieteType, ApiResponse } from '@/types/pages/societeTypes'

// GET /api/societes/[id] - Get single societe
export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const societe = db.find(s => s._id === params.id || s.id === params.id)

    if (!societe) {
      const response: ApiResponse<never> = {
        success: false,
        message: 'Société non trouvée'
      }

      return NextResponse.json(response, { status: 404 })
    }

    const response: ApiResponse<SocieteType> = {
      success: true,
      message: 'Société récupérée avec succès',
      data: societe
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching societe:', error)

    return NextResponse.json(
      {
        success: false,
        message: 'Erreur lors de la récupération de la société',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

// PUT /api/societes/[id] - Update societe
export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()

    // Find societe
    const societeIndex = db.findIndex(s => s._id === params.id || s.id === params.id)

    if (societeIndex === -1) {
      const response: ApiResponse<never> = {
        success: false,
        message: 'Société non trouvée'
      }

      return NextResponse.json(response, { status: 404 })
    }

    // Clean phone numbers
    const cleanedData = cleanPhoneNumbers(body)

    // Validate data
    const { isValid, errors } = validateSociete(cleanedData)

    if (!isValid) {
      const response: ApiResponse<never> = {
        success: false,
        message: 'Erreurs de validation',
        errors
      }

      return NextResponse.json(response, { status: 400 })
    }

    // Update societe
    const updatedSociete: SocieteType = {
      ...db[societeIndex],
      ...cleanedData,
      updatedAt: new Date().toISOString()
    }

    db[societeIndex] = updatedSociete

    const response: ApiResponse<SocieteType> = {
      success: true,
      message: 'Société mise à jour avec succès',
      data: updatedSociete
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error updating societe:', error)

    return NextResponse.json(
      {
        success: false,
        message: 'Erreur lors de la mise à jour de la société',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

// DELETE /api/societes/[id] - Delete societe
export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const societeIndex = db.findIndex(s => s._id === params.id || s.id === params.id)

    if (societeIndex === -1) {
      const response: ApiResponse<never> = {
        success: false,
        message: 'Société non trouvée'
      }

      return NextResponse.json(response, { status: 404 })
    }

    const deletedSociete = db.splice(societeIndex, 1)[0]

    const response: ApiResponse<SocieteType> = {
      success: true,
      message: 'Société supprimée avec succès',
      data: deletedSociete
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error deleting societe:', error)

    return NextResponse.json(
      {
        success: false,
        message: 'Erreur lors de la suppression de la société',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

'use client'

import { useState, useEffect } from 'react'

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Button,
  Card
} from '@mui/material'

const DeliveryNotesList = ({ onEdit, onView, onCreate }) => {
  const [data, setData] = useState([])

  useEffect(() => {
    fetch('http://localhost:5000/api/bonsortie')
      .then(res => res.json())
      .then(json => setData(json))
  }, [])

  return (
    <Card>
      <div className='p-4 flex justify-end'>
        <Button variant='contained' startIcon={<i className='tabler-plus' />} onClick={onCreate}>
          Nouveau Bon
        </Button>
      </div>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Numéro</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Transporteur</TableCell>
              <TableCell>Provenance</TableCell>
              <TableCell align='center'>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map(row => (
              <TableRow key={row._id}>
                <TableCell>{row.numero}</TableCell>
                <TableCell>{row.date}</TableCell>
                <TableCell>{row.transporter}</TableCell>
                <TableCell>{row.depotSource}</TableCell>
                <TableCell align='center'>
                  <IconButton onClick={() => onView(row._id)}>
                    <i className='tabler-eye text-info' />
                  </IconButton>
                  <IconButton onClick={() => onEdit(row._id)}>
                    <i className='tabler-edit text-primary' />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Card>
  )
}

export default DeliveryNotesList

import Typography from '@mui/material/Typography'

import StockManager from '@views/stock/StockManager'

export default async function StockPage() {
  return (
    <div className='flex flex-col gap-6'>
      <Typography variant='h4'>État de Stock Global</Typography>
      <StockManager />
    </div>
  )
}

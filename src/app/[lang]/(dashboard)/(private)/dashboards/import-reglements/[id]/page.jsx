import ReglementDetailView from '@/views/reglements/ReglementDetailView'

const Page = async ({ params }) => {
  const { id } = await params

  return <ReglementDetailView id={id} />
}

export default Page

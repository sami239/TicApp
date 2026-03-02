// MUI Imports
import Card from '@mui/material/Card'
import CardMedia from '@mui/material/CardMedia'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'

// Dummy data based on your structure
const donnéesInitiales = {
  nom_comm: 'TechCorp Solutions',
  activite_comm: 'Développement de logiciels et services informatiques',
  email: 'contact@techcorp.com',
  telephone: '+216 71 123 456',
  adresse: '15 Avenue Habib Bourguiba, Centre Ville',
  pays: 'tunisie',
  ville: 'Tunis',
  matr_fisc: '0123456789ABC',
  id: 'TC2025001',
  id_depot: 'DEP789456',
  fax: '+216 71 123 457',
  gsm: '+216 98 765 432',
  code_tva: 'TN123456789',
  code_cat: 'CAT001',
  n_etab_sec: 'ETAB2025',
  resp_finan: 'Ahmed Ben Salem',
  register_comm: 'RC123456',
  code_douane: 'TN001234',
  compte_bancaire: 'TN59 1234 5678 9012 3456 7890 12',
  banque: 'Banque Internationale Arabe de Tunisie',
  compte_postale: 'CCP 12345678',
  logo: '/images/logos/techcorp-logo.png',
  site_web: 'https://www.techcorp.tn',
  origine_march: 'Marché local et export'
}

// Adapted profile data structure
const profileData = {
  coverImg: '/images/covers/company-cover.jpg', // Default cover image
  profileImg: '/images/avatars/1.png',
  fullName: donnéesInitiales.nom_comm,
  designation: donnéesInitiales.activite_comm,
  designationIcon: 'tabler-briefcase',
  location: `${donnéesInitiales.ville}, ${donnéesInitiales.pays}`,
  joiningDate: 'Depuis 2025', // Based on your ID pattern
  email: donnéesInitiales.email,
  phone: donnéesInitiales.telephone,
  responsable: donnéesInitiales.resp_finan
}

const UserProfileHeader = () => {
  return (
    <Card>
      <CardMedia
        image={profileData.coverImg}
        className='bs-[250px]'
        sx={{ backgroundColor: '#6E62E5' }} // Fallback color
      />
      <CardContent className='flex gap-5 justify-center flex-col items-center md:items-end md:flex-row !pt-0 md:justify-start'>
        <div className='flex rounded-bs-md mbs-[-40px] border-[5px] mis-[-5px] border-be-0 border-backgroundPaper bg-backgroundPaper'>
          <img
            height={120}
            width={120}
            src={profileData.profileImg}
            className='rounded'
            alt='Company Logo'
            onError={e => {
              // Fallback for missing logo
              e.currentTarget.src =
                'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDEyMCAxMjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iMTIwIiBmaWxsPSIjZjVmNWY1Ii8+Cjx0ZXh0IHg9IjYwIiB5PSI2NSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjE0IiBmaWxsPSIjNjY2Ij5Mb2dvPC90ZXh0Pgo8L3N2Zz4K'
            }}
          />
        </div>
        <div className='flex is-full justify-start self-end flex-col items-center gap-6 sm-gap-0 sm:flex-row sm:justify-between sm:items-end'>
          <div className='flex flex-col items-center sm:items-start gap-2'>
            <Typography variant='h4'>{profileData.fullName}</Typography>
            <div className='flex flex-wrap gap-6 justify-center sm:justify-normal'>
              <div className='flex items-center gap-2'>
                {profileData.designationIcon && <i className={profileData.designationIcon} />}
                <Typography className='font-medium'>{profileData.designation}</Typography>
              </div>
              <div className='flex items-center gap-2'>
                <i className='tabler-map-pin' />
                <Typography className='font-medium'>{profileData.location}</Typography>
              </div>
              <div className='flex items-center gap-2'>
                <i className='tabler-calendar' />
                <Typography className='font-medium'>{profileData.joiningDate}</Typography>
              </div>
            </div>
            <div className='flex flex-wrap gap-4 justify-center sm:justify-normal mt-2'>
              <div className='flex items-center gap-2'>
                <i className='tabler-mail' />
                <Typography variant='body2' className='text-textSecondary'>
                  {profileData.email}
                </Typography>
              </div>
              <div className='flex items-center gap-2'>
                <i className='tabler-phone' />
                <Typography variant='body2' className='text-textSecondary'>
                  {profileData.phone}
                </Typography>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default UserProfileHeader

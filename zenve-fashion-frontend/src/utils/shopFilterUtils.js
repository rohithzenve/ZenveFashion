import {
  FaCat,
  FaDog,
  FaPaw,
  FaPerson,
  FaPersonDress,
  FaTableCellsLarge,
  FaUserGroup,
} from 'react-icons/fa6'
import {
  audienceOptions,
  defaultShopDescription,
  petTypeOptions,
  twinForDescriptions,
} from '../data/filterOptions'

const petTypeIcons = {
  dog: FaDog,
  kitten: FaCat,
}

const allChip = {
  id: 'all',
  label: 'All',
  icon: FaTableCellsLarge,
  params: {},
}
const menChip = {
  id: 'men',
  label: 'Men',
  icon: FaPerson,
  params: { audience: 'men' },
}
const womenChip = {
  id: 'women',
  label: 'Women',
  icon: FaPersonDress,
  params: { audience: 'women' },
}
const petsChip = {
  id: 'pets',
  label: 'Pets',
  icon: FaPaw,
  params: { audience: 'pets' },
}
const twinChip = {
  id: 'twin',
  label: 'Twinning',
  icon: FaUserGroup,
  params: { audience: 'twin' },
}

const petChips = [
  {
    id: 'pets-all',
    label: 'All',
    icon: FaPaw,
    params: { audience: 'pets' },
  },
  ...petTypeOptions.map((option) => ({
    id: option.value,
    label: option.label,
    icon: petTypeIcons[option.value],
    params: { audience: 'pets', petType: option.value },
  })),
]

const getTwinChip = (twinFor) => ({
  id: `twin-${twinFor}`,
  label: 'Twinning',
  icon: FaUserGroup,
  params: { audience: 'twin', twinFor },
})

export const getAudienceChips = ({ audience, twinFor }) => {
  const context = audience === 'twin' ? twinFor : audience

  if (context === 'men') return [menChip, getTwinChip('men')]
  if (context === 'women') return [womenChip, getTwinChip('women')]
  if (context === 'pets') return petChips

  return [allChip, menChip, womenChip, petsChip, twinChip]
}

export const isChipActive = (chip, filters) =>
  (chip.params.audience || 'all') === filters.audience &&
  (chip.params.twinFor || 'all') === filters.twinFor &&
  (chip.params.petType || 'all') === filters.petType

export const getShopHeading = ({ audience, twinFor, petType }) => {
  if (audience === 'pets') {
    const petOption = petTypeOptions.find((option) => option.value === petType)

    if (petOption) {
      return { heading: petOption.label, description: petOption.description }
    }
  }

  const audienceOption = audienceOptions.find(
    (option) => option.value === audience,
  )

  if (audience === 'twin' && twinForDescriptions[twinFor]) {
    return {
      heading: audienceOption.label,
      description: twinForDescriptions[twinFor],
    }
  }

  if (audienceOption) {
    return {
      heading: audienceOption.label,
      description: audienceOption.description,
    }
  }

  return { heading: 'All designs', description: defaultShopDescription }
}
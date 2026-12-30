import {
  PiCatDuotone,
  PiDogDuotone,
  PiDressDuotone,
  PiGridFourDuotone,
  PiPawPrintDuotone,
  PiShirtFoldedDuotone,
  PiUsersThreeDuotone,
} from 'react-icons/pi'
import {
  audienceOptions,
  defaultShopDescription,
  petTypeOptions,
  twinForDescriptions,
} from '../data/filterOptions'

const petTypeIcons = {
  dog: PiDogDuotone,
  kitten: PiCatDuotone,
}

const allChip = {
  id: 'all',
  label: 'All',
  icon: PiGridFourDuotone,
  params: {},
}
const menChip = {
  id: 'men',
  label: 'Men',
  icon: PiShirtFoldedDuotone,
  params: { audience: 'men' },
}
const womenChip = {
  id: 'women',
  label: 'Women',
  icon: PiDressDuotone,
  params: { audience: 'women' },
}
const petsChip = {
  id: 'pets',
  label: 'Pets',
  icon: PiPawPrintDuotone,
  params: { audience: 'pets' },
}
const twinChip = {
  id: 'twin',
  label: 'Twinning',
  icon: PiUsersThreeDuotone,
  params: { audience: 'twin' },
}

const petChips = [
  allChip,
  {
    id: 'pets-all',
    label: 'All pets',
    icon: PiPawPrintDuotone,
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
  icon: PiUsersThreeDuotone,
  params: { audience: 'twin', twinFor },
})

export const getAudienceChips = ({ audience, twinFor }) => {
  const context = audience === 'twin' ? twinFor : audience

  if (context === 'men') return [allChip, menChip, getTwinChip('men')]
  if (context === 'women') return [allChip, womenChip, getTwinChip('women')]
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
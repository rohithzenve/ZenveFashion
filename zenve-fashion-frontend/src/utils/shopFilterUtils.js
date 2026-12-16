import {
  audienceOptions,
  defaultShopDescription,
  petTypeOptions,
  twinForDescriptions,
} from '../data/filterOptions'

const allChip = { id: 'all', label: 'All', params: {} }
const menChip = { id: 'men', label: 'Men', params: { audience: 'men' } }
const womenChip = { id: 'women', label: 'Women', params: { audience: 'women' } }
const petsChip = { id: 'pets', label: 'Pets', params: { audience: 'pets' } }
const twinChip = { id: 'twin', label: 'Twinning', params: { audience: 'twin' } }

const petChips = [
  { id: 'pets-all', label: 'All', params: { audience: 'pets' } },
  ...petTypeOptions.map((option) => ({
    id: option.value,
    label: option.label,
    params: { audience: 'pets', petType: option.value },
  })),
]

const getTwinChip = (twinFor) => ({
  id: `twin-${twinFor}`,
  label: 'Twinning',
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
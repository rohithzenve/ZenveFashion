import { useState } from 'react'

function ProductGallery({ images, name }) {
  const [selectedIndex, setSelectedIndex] = useState(0)

  return (
    <div>
      <div className="aspect-[4/5] overflow-hidden bg-ivory">
        <img
          key={images[selectedIndex]}
          src={images[selectedIndex]}
          alt={name}
          className="h-full w-full animate-fade-in object-cover"
        />
      </div>

      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className={`aspect-square overflow-hidden border-2 bg-ivory transition ${
                index === selectedIndex
                  ? 'border-forest-900'
                  : 'border-transparent opacity-70 hover:opacity-100'
              }`}
            >
              <img
                src={image}
                alt={`${name} view ${index + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductGallery
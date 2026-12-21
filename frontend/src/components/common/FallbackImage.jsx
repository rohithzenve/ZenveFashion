import { useState } from 'react'

function FallbackImage({ src, fallbackSrc, alt, ...imageProps }) {
  const [hasFailed, setHasFailed] = useState(false)

  return (
    <img
      src={hasFailed ? fallbackSrc : src}
      alt={alt}
      onError={() => setHasFailed(true)}
      {...imageProps}
    />
  )
}

export default FallbackImage
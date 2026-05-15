import Image from 'next/image'

const Hero = () => {
  return (
    <div className=' text-white gap-10 mt-14'>
      <div className='flex flex-col items-center gap-10 px-3'>

        <div className="relative inline-block bg-white/4 px-5 py-3 font-fragment-mono uppercase -z-10 text-sm sm:text-base">
          <span className="absolute left-0 top-0 h-3 w-3 border-l border-t border-white" />
          <span className="absolute left-0 bottom-0 h-3 w-3 border-l border-b border-white" />
          <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-white" />
          <span className="absolute top-0 right-0 h-3 w-3 border-t border-r border-white" />
          Entrez dans une nouvelle dimension
        </div>

        <div className='flex flex-col items-center gap-7 text-center'>
          <h1 className='text-4xl sm:text-[40px] md:text-7xl'>Découvrez le Futur des<br />Casques Immersifs</h1>
          <p className='text-white/60 max-w-[370px]'>Une technologie pensée pour effacer la frontière entre le monde physique et le monde numérique.</p>
        </div>

        <div className='flex items-center mx-auto gap-5 lg:gap-10 flex-col lg:flex-row'>
          <div className='flex items-center gap-2.5 font-fragment-mono'>
            <Image src={'/svgs/resolution.svg'} width={15} height={15} alt='Résolution 8K par oeil' className='min-w-3.5' />
            <p className='text-sm uppercase tracking-wider'>Résolution 8K par oeil</p>
          </div>
          <Separator />
          <div className='flex items-center gap-2.5 font-fragment-mono'>
            <Image src={'/svgs/neural-tracking.svg'} width={15} height={15} alt='Tracking neuronal ultra-précis' className='min-w-3.5' />
            <p className='text-sm uppercase tracking-wider'>Tracking neuronal ultra-précis</p>
          </div>
          <Separator />
          <div className='flex items-center gap-2.5 font-fragment-mono'>
            <Image src={'/svgs/audio-spatial.svg'} width={15} height={15} alt='Audio spatial adaptatif' className='min-w-3.5' />
            <p className='text-sm uppercase tracking-wider'>Audio spatial adaptatif</p>
          </div>
        </div>

      </div>

      <div className='w-full h-215 relative -mt-75 md:-mt-52 -z-10 overflow-hidden'>
        <Image src={'/svgs/hero.svg'} fill className='object-contain -left-4! md:-left-10! xl:-left-32!' alt='Product Image' />
        <Image src={'/svgs/hero-grid.svg'} width={600} height={600} className='object-cover absolute -top-10 -left-8 h-260.25 w-full' alt='Grid' />
        <div className='relative w-full h-auto -z-20 top-[305px] md:top-[180px] lg:top-[95px] xl:-top-[75px]'>
          <Image src={'/svgs/hero-light.svg'} width={600} height={600} className='object-cover absolute w-full' alt='Light Shadow' />
        </div>
      </div>
    </div>
  )
}

const Separator = () => <div className='bg-white/10 w-px h-10' />

export default Hero
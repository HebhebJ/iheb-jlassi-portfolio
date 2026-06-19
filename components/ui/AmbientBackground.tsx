'use client';

const AmbientBackground = () => {
  return (
    <div className='fixed inset-0 pointer-events-none overflow-hidden z-0'>
      {/* Orb 1 — top left, purple */}
      <div
        className='absolute w-[600px] h-[600px] rounded-full opacity-[0.07] blur-[120px] animate-orb1'
        style={{
          background: 'radial-gradient(circle, #a855f7 0%, transparent 70%)',
          top: '-10%',
          left: '-10%',
        }}
      />
      {/* Orb 2 — bottom right, blue */}
      <div
        className='absolute w-[500px] h-[500px] rounded-full opacity-[0.06] blur-[100px] animate-orb2'
        style={{
          background: 'radial-gradient(circle, #3b82f6 0%, transparent 70%)',
          bottom: '-5%',
          right: '-10%',
        }}
      />
      {/* Orb 3 — center right, teal */}
      <div
        className='absolute w-[400px] h-[400px] rounded-full opacity-[0.05] blur-[90px] animate-orb3'
        style={{
          background: 'radial-gradient(circle, #14b8a6 0%, transparent 70%)',
          top: '40%',
          right: '5%',
        }}
      />
      {/* Orb 4 — bottom left, rose */}
      <div
        className='absolute w-[350px] h-[350px] rounded-full opacity-[0.04] blur-[80px] animate-orb4'
        style={{
          background: 'radial-gradient(circle, #f43f5e 0%, transparent 70%)',
          bottom: '20%',
          left: '-5%',
        }}
      />

      {/* Subtle grid overlay */}
      <div
        className='absolute inset-0 opacity-[0.03]'
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />
    </div>
  );
};

export default AmbientBackground;

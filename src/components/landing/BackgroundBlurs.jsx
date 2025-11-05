import React from 'react';

const BackgroundBlurs = () => {
  return (
    <div className="background-blurs">
      <div className="absolute w-[600px] h-[600px] bg-gradient-radial from-orange-900/40 to-transparent rounded-full top-[5%] left-[-10%] blur-[140px] blur-element"></div>
      <div className="absolute w-[500px] h-[500px] bg-gradient-radial from-rose-600/30 to-transparent rounded-full bottom-[5%] right-[5%] blur-[140px] blur-element"></div>
      <div className="absolute w-[550px] h-[550px] bg-gradient-radial from-purple-900/30 to-transparent rounded-full top-[35%] right-[15%] blur-[140px] blur-element"></div>
    </div>
  );
};

export default BackgroundBlurs;
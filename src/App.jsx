import React from 'react';
import ResponsiveAppBar from './componets/navbar/navbar';
import MultiActionAreaCard from './componets/cards/cards';
import dishes from './caardData';

const App = () => {
  return (
    <div>
      <ResponsiveAppBar />
      <MultiActionAreaCard img={dishes.img} description={dishes.description} name={dishes.name} />
    </div>
  );
};

export default App;

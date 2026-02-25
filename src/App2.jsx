import React, { useState } from 'react';
import './App.css'


function App() {
  return (
    <div className="container">
      <header className="header">
        <img src="http://learningwebdesign.com/4e/materials/chapter04/bistro/blackgoose.png" className="logo" />
        <h1>BLACK GOOSE BISTRO</h1>
      </header>

      <hr className="divider" />

      <section>
        <h2>The Restaurant</h2>
        <p><strong>The Black Goose Bistro offers casual lunch and dinner fare in a hip atmosphere. 
           The menu changes regularly to highlight the freshest ingredients.</strong></p>
      </section>

      <section>
        <h2>Catering</h2>
        <p>You have fun... <em>we'll handle the cooking</em>. Black Goose Catering can 
           handle events from snacks for bridge club to elegant corporate fundraisers.</p>
      </section>

      <section>
        <h2>Location and Hours</h2>
        <p>Seekonk, Massachusetts;<br />
           Monday through Thursday 11am to 9pm,<br />
           Friday and Saturday, 11am to midnight</p>
      </section>
    </div>
  );
}

export default App;

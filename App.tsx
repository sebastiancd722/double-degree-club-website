import React from 'react';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Events } from './pages/Events';
import { Team } from './pages/Team';
import { Contact } from './pages/Contact';

function App() {
  return (
    <Layout>
      <Home id="hero" />
      <About id="about" />
      <Events id="events" />
      <Team id="team" />
      <Contact id="contact" />
    </Layout>
  );
}

export default App;
import React, { useState } from 'react';
import './campues.scss';
import CampusModulos from './Modulos';
import CampusVideos from './Videos';
import Create from './Create';

const CampusPage: React.FC = () => {
  const [view, setView] = useState<"modules" | "videos" | "create">("modules");

  const buttonsTab = [
    {
      key: 'modules' as const,
      label: 'Modulos',
      view: <CampusModulos />
    },
    {
      key: 'videos' as const,
      label: 'Videos',
      view: <CampusVideos />
    },
    {
      key: 'create' as const,
      label: 'Crear',
      view: <Create />
    },
  ];

  const activeTab = buttonsTab.find(tab => tab.key === view);

  return (
    <div className='campues_container'>
      <h3>Gestión del Campus Virtual</h3>

      <ul className="option_view">
        {buttonsTab.map(tab => (
          <li 
            key={tab.key} 
            className={view === tab.key ? "active" : ""}
          >
            <button onClick={() => setView(tab.key)}>
              {tab.label}
            </button>
          </li>
        ))}
      </ul>

      <div className="tab_content">
        {activeTab?.view}
      </div>
    </div>
  )
}

export default CampusPage;

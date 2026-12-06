import { useState } from 'react';
import { Compass, Info } from 'lucide-react';
import DataBadge from './DataBadge';
import type { EcosystemFocus, EcosystemProfile } from '../types';

const focusOrder: EcosystemFocus[] = ['environment', 'producers', 'consumers', 'decomposers'];

export default function EcosystemPanel({
  profile,
  focus,
  setFocus,
}: {
  profile?: EcosystemProfile;
  focus: EcosystemFocus;
  setFocus: (value: EcosystemFocus) => void;
}) {
  const [phaseId, setPhaseId] = useState(profile?.phase?.options[0]?.id ?? '');
  if (!profile) return null;
  const activeFocus = profile.focus[focus] ?? profile.focus.environment;
  const phase = profile.phase?.options.find((option) => option.id === phaseId) ?? profile.phase?.options[0];

  return (
    <div className="ecosystem-panel">
      <div className="ecosystem-head">
        <div className="scenario-species">
          <span className="scenario-icon">{profile.icon}</span>
          <div>
            <strong>{profile.name} – {profile.location}</strong>
            <small>Khám phá thành phần và mối liên hệ trong hệ sinh thái</small>
          </div>
        </div>
        <DataBadge status={profile.dataStatus} note={profile.dataNote} />
      </div>

      <div className="ecosystem-focus-grid">
        {focusOrder.map((key) => {
          const item = profile.focus[key];
          return (
            <button
              key={key}
              className={`ecosystem-focus-card ${focus === key ? 'active' : ''}`}
              onClick={() => setFocus(key)}
              aria-pressed={focus === key}
            >
              <span className="focus-tag">{item.tag}</span>
              <strong>{item.label}</strong>
              <small>{item.detail}</small>
            </button>
          );
        })}
      </div>

      <div className="ecosystem-detail">
        <div className="ecosystem-detail-head">
          <span className="focus-tag">{activeFocus.tag}</span>
          <h4>{activeFocus.label}</h4>
        </div>
        <p>{activeFocus.detail}</p>
        <div className="guiding-question"><Compass size={16} /><span>{activeFocus.question}</span></div>
      </div>

      {profile.phase && phase && (
        <div className="ecosystem-phase">
          <div className="ecosystem-phase-head">
            <div>
              <h4>{profile.phase.label}</h4>
              <p>{profile.phase.note}</p>
            </div>
            <div className="phase-options">
              {profile.phase.options.map((option) => (
                <button
                  key={option.id}
                  className={phase.id === option.id ? 'active' : ''}
                  onClick={() => setPhaseId(option.id)}
                  aria-pressed={phase.id === option.id}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
          <div className="phase-summary">{phase.summary}</div>
          <ul className="phase-changes">
            {phase.changes.map((change) => <li key={change}>{change}</li>)}
          </ul>
        </div>
      )}

      <div className="scientific-note">
        <Info size={16} />
        <span>{profile.dataNote}</span>
      </div>
    </div>
  );
}

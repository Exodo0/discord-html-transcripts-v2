import React from 'react';
import { type MessageActionRowComponent, ComponentType } from 'discord.js';
import { parseDiscordEmoji } from '../../../utils/utils';
import { getSelectTypeLabel } from './utils';

function DiscordSelectMenu({
  component,
}: {
  component: Exclude<MessageActionRowComponent, { type: ComponentType.Button }>;
}) {
  const isStringSelect = component.type === ComponentType.StringSelect;
  const placeholder = component.placeholder || getSelectTypeLabel(component.type);

  return (
    <div className="discord-select-menu">
      <div className="discord-select-menu-placeholder">{placeholder}</div>
      <div className="discord-select-menu-arrow">
        <svg width="24" height="24" viewBox="0 0 24 24">
          <path fill="currentColor" d="M7 10L12 15L17 10H7Z" />
        </svg>
      </div>
      {isStringSelect && component.options && component.options.length > 0 && (
        <div className="discord-select-menu-options" style={{ display: 'none' }}>
          {component.options.map((option, idx) => (
            <div key={idx} className="discord-select-menu-option">
              {option.emoji && <span>{parseDiscordEmoji(option.emoji)}</span>}
              <div>
                <div className="discord-select-menu-option-label">{option.label}</div>
                {option.description && <div className="discord-select-menu-option-desc">{option.description}</div>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default DiscordSelectMenu;

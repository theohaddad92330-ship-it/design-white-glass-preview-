import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SettingsBlock } from './SettingsBlock'

describe('SettingsBlock — la carte des Réglages (Théo V22)', () => {
  it('rend UNE carte, son titre DANS la carte, sa phrase et son geste', () => {
    render(
      <SettingsBlock
        label="Rythme et canaux"
        description="Quand ça arrive, et par où."
        actions={<button type="button">Ajouter</button>}
        testId="bloc"
      >
        <p data-testid="ligne-1">une ligne</p>
      </SettingsBlock>,
    )
    expect(screen.getByTestId('bloc').tagName).toBe('SECTION')
    expect(screen.getByRole('heading', { level: 2, name: 'Rythme et canaux' })).toBeInTheDocument()
    expect(screen.getByText('Quand ça arrive, et par où.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Ajouter' })).toBeInTheDocument()
    expect(screen.getByTestId('ligne-1')).toBeInTheDocument()
  })

  it('`bare` ne rend NI la carte NI son en-tête — les lignes seules', () => {
    const { container } = render(
      <SettingsBlock label="SMS" description="Seulement les alertes urgentes." bare>
        <p data-testid="ligne-1">une ligne</p>
      </SettingsBlock>,
    )
    expect(screen.getByTestId('ligne-1')).toBeInTheDocument()
    expect(container.querySelector('section')).toBeNull()
    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
    expect(screen.queryByText('SMS')).not.toBeInTheDocument()
    expect(screen.queryByText('Seulement les alertes urgentes.')).not.toBeInTheDocument()
  })

  it('`bare` laisse ses lignes FRÈRES de celles du bloc qui les accueille', () => {
    // Le filet de `SettingsRow` (`last:border-b-0`) compte ses FRÈRES : un
    // conteneur autour des lignes « bare » couperait la série de filets au
    // milieu de la carte.
    const { container } = render(
      <SettingsBlock label="Rythme et canaux">
        <p data-testid="ligne-1">une</p>
        <SettingsBlock label="SMS" bare>
          <p data-testid="ligne-2">deux</p>
        </SettingsBlock>
      </SettingsBlock>,
    )
    expect(screen.getByTestId('ligne-1').parentElement).toBe(screen.getByTestId('ligne-2').parentElement)
    expect(container.querySelectorAll('section')).toHaveLength(1)
    expect(screen.getAllByRole('heading')).toHaveLength(1)
  })
})

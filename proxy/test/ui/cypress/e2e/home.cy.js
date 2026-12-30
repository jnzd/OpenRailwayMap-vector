/**
 * The tests below should contain no cy.wait(...)
 * but there is no wait to make cypress wait for map load events.
 */
function selectPresetOption(name) {
  cy.get('.maplibregl-ctrl-preset .orm-style-pill-trigger').click()
  cy.get('.orm-preset-menu.open').should('be.visible')
  // Match the title only, descriptions can contain the names of other presets
  cy.contains('.orm-preset-menu .orm-preset-option-name', new RegExp(`^${name}$`)).click()
}

function openLayerGroup(groupName) {
  cy.get('.maplibregl-ctrl-style .orm-style-pill-trigger').click()
  cy.get('.orm-layers-panel.open').should('be.visible')
  cy.contains('.orm-layers-panel .orm-layer-row-btn', groupName).click()
  cy.contains('.orm-layers-panel .orm-layer-group', groupName)
    .find('.orm-layer-options-wrap')
    .should('be.visible')
}

function selectLayerOption(groupName, optionName) {
  cy.contains('.orm-layers-panel .orm-layer-group', groupName)
    .contains('.orm-option-chip', optionName)
    .click()
}

describe('home page', () => {
  it('switching presets (light mode)', () => {
    cy.visit('/#view=9.88/52.5134/13.4024')

    selectPresetOption('Infrastructure')
    cy.url().should('not.include', 'tracks=')

    cy.wait(3000)
    cy.screenshot()

    cy.get('.date-toggle-btn').click()
    cy.get('.maplibregl-ctrl-date input[type=range]').invoke('val', 1947).trigger('input').trigger('change')
    cy.get('.date-display').should('have.value', '1947')
    cy.url().should('include', 'date=1947')

    cy.wait(3000)
    cy.screenshot()

    cy.get('.maplibregl-ctrl-date input[type=range]').invoke('val', (new Date()).getFullYear()).trigger('input').trigger('change')
    cy.get('.date-display').should('have.value', 'present')
    cy.url().should('not.include', 'date=')
    cy.get('.date-close-btn').click()

    selectPresetOption('Speed')
    cy.url().should('include', 'tracks=speed')

    cy.wait(3000)
    cy.screenshot()

    selectPresetOption('Train protection')
    cy.url().should('include', 'tracks=train_protection')

    cy.wait(3000)
    cy.screenshot()

    selectPresetOption('Electrification')
    cy.url().should('include', 'tracks=voltage_frequency')

    cy.wait(3000)
    cy.screenshot()

    selectPresetOption('Track')
    cy.url().should('include', 'tracks=gauge')

    cy.wait(3000)
    cy.screenshot()

    selectPresetOption('Operator')
    cy.url().should('include', 'tracks=operator')

    cy.wait(3000)
    cy.screenshot()

    selectPresetOption('Routes')
    cy.url().should('include', 'tracks=routes')

    cy.wait(3000)
    cy.screenshot()
  })

  it('switching style, tracks', () => {
    cy.visit('/#view=9.88/52.5134/13.4024')

    openLayerGroup('Tracks')

    selectLayerOption('Tracks', 'Usage')
    cy.url().should('not.include', 'tracks=')

    selectLayerOption('Tracks', 'Speed')
    cy.url().should('include', 'tracks=speed')

    selectLayerOption('Tracks', 'Train protection')
    cy.url().should('include', 'tracks=train_protection')

    selectLayerOption('Tracks', 'Voltage & frequency')
    cy.url().should('include', 'tracks=voltage_frequency')

    selectLayerOption('Tracks', 'Maximum current')
    cy.url().should('include', 'tracks=maximum_current')

    selectLayerOption('Tracks', 'Electrical power')
    cy.url().should('include', 'tracks=power')

    selectLayerOption('Tracks', 'Track gauge')
    cy.url().should('include', 'tracks=gauge')

    selectLayerOption('Tracks', 'Loading gauge')
    cy.url().should('include', 'tracks=loading_gauge')

    selectLayerOption('Tracks', 'Track class')
    cy.url().should('include', 'tracks=track_class')

    selectLayerOption('Tracks', 'Operator')
    cy.url().should('include', 'tracks=operator')

    selectLayerOption('Tracks', 'Routes')
    cy.url().should('include', 'tracks=routes')

    selectLayerOption('Tracks', 'Number of tracks')
    cy.url().should('include', 'tracks=passenger_lines')
  })

  it('switching style, stations', () => {
    cy.visit('/#view=9.88/52.5134/13.4024')

    openLayerGroup('Stations')

    selectLayerOption('Stations', 'Modality')
    cy.url().should('not.include', 'stations=')

    selectLayerOption('Stations', 'Operator')
    cy.url().should('include', 'stations=operator')

    selectLayerOption('Stations', 'None')
    cy.url().should('include', 'stations=none')
  })

  it('switching style, platforms', () => {
    cy.visit('/#view=9.88/52.5134/13.4024')

    openLayerGroup('Platforms')

    selectLayerOption('Platforms', 'Plain')
    cy.url().should('not.include', 'platforms=')

    selectLayerOption('Platforms', 'None')
    cy.url().should('include', 'platforms=none')
  })

  it('switching style, switches', () => {
    cy.visit('/#view=9.88/52.5134/13.4024')

    openLayerGroup('Switches')

    selectLayerOption('Switches', 'Plain')
    cy.url().should('not.include', 'switches=')

    selectLayerOption('Switches', 'None')
    cy.url().should('include', 'switches=none')
  })

  it('switching style, signals', () => {
    cy.visit('/#view=9.88/52.5134/13.4024')

    openLayerGroup('Signals')

    selectLayerOption('Signals', 'Main')
    cy.url().should('include', 'signals=[main]')

    selectLayerOption('Signals', 'Distant')
    cy.url().should('include', 'signals=[main,distant]')

    selectLayerOption('Signals', 'Speed')
    cy.url().should('include', 'signals=[main,distant,speed]')

    selectLayerOption('Signals', 'Train protection')
    cy.url().should('include', 'signals=[main,distant,speed,train_protection]')

    selectLayerOption('Signals', 'Electricity')
    cy.url().should('include', 'signals=[main,distant,speed,train_protection,electricity]')

    selectLayerOption('Signals', 'Station')
    cy.url().should('include', 'signals=[main,distant,speed,train_protection,electricity,station]')

    selectLayerOption('Signals', 'Radio')
    cy.url().should('include', 'signals=[main,distant,speed,train_protection,electricity,station,radio]')

    selectLayerOption('Signals', 'Shunting')
    cy.url().should('include', 'signals=[main,distant,speed,train_protection,electricity,station,radio,shunting]')

    selectLayerOption('Signals', 'Other')
    cy.url().should('include', 'signals=[main,distant,speed,train_protection,electricity,station,radio,shunting,other]')
  })

  it('switching style, points of interest', () => {
    cy.visit('/#view=9.88/52.5134/13.4024')

    openLayerGroup('Points of interest')

    selectLayerOption('Points of interest', 'Radio')
    cy.url().should('include', 'pois=[facility,equipment,level_crossing,train_protection]')

    selectLayerOption('Points of interest', 'Radio')
    cy.url().should('not.include', 'pois=')

    selectLayerOption('Points of interest', 'Facility')
    cy.url().should('include', 'pois=[equipment,level_crossing,train_protection,radio]')

    selectLayerOption('Points of interest', 'Equipment')
    cy.url().should('include', 'pois=[level_crossing,train_protection,radio]')

    selectLayerOption('Points of interest', 'Operator')
    cy.url().should('include', 'pois=[level_crossing,train_protection,radio,operator]')

    selectLayerOption('Points of interest', 'Vacancy detection')
    cy.url().should('include', 'pois=[level_crossing,train_protection,radio,operator,vacancy_detection]')

    selectLayerOption('Points of interest', 'Electrical equipment')
    cy.url().should('include', 'pois=[level_crossing,train_protection,radio,operator,vacancy_detection,electrical_equipment]')

    selectLayerOption('Points of interest', 'Level crossing')
    cy.url().should('include', 'pois=[train_protection,radio,operator,vacancy_detection,electrical_equipment]')

    selectLayerOption('Points of interest', 'Train protection')
    cy.url().should('include', 'pois=[radio,operator,vacancy_detection,electrical_equipment]')
  })

  it('switching style, boxes', () => {
    cy.visit('/#view=9.88/52.5134/13.4024')

    openLayerGroup('Boxes')

    selectLayerOption('Boxes', 'Plain')
    cy.url().should('include', 'boxes=plain')

    selectLayerOption('Boxes', 'Operator')
    cy.url().should('include', 'boxes=operator')

    selectLayerOption('Boxes', 'None')
    cy.url().should('not.include', 'boxes=')
  })

  it('switching style, substations', () => {
    cy.visit('/#view=9.88/52.5134/13.4024')

    openLayerGroup('Substations')

    selectLayerOption('Substations', 'Plain')
    cy.url().should('include', 'substations=plain')

    selectLayerOption('Substations', 'None')
    cy.url().should('not.include', 'substations=')
  })

  it('switching style, catenaries', () => {
    cy.visit('/#view=9.88/52.5134/13.4024')

    openLayerGroup('Catenaries')

    selectLayerOption('Catenaries', 'Plain')
    cy.url().should('include', 'catenaries=plain')

    selectLayerOption('Catenaries', 'Operator')
    cy.url().should('include', 'catenaries=operator')

    selectLayerOption('Catenaries', 'None')
    cy.url().should('not.include', 'catenaries=')
  })

  it('switching presets (dark mode)', () => {
    cy.visit('/#view=9.88/52.5134/13.4024')

    cy.get('.maplibregl-ctrl-configuration').click()
    cy.get('#settings-appearance-heading').should('be.visible')
    cy.get('label').contains('Dark').click()

    cy.screenshot()

    cy.get('#configuration-backdrop .btn-close').click()
    cy.get('#settings-appearance-heading').should('not.be.visible')
    cy.url().should('not.include', 'tracks=')

    cy.wait(3000)
    cy.screenshot()

    cy.get('.date-toggle-btn').click()
    cy.get('.maplibregl-ctrl-date input[type=range]').invoke('val', 1947).trigger('input').trigger('change')
    cy.get('.date-display').should('have.value', '1947')
    cy.url().should('include', 'date=1947')

    cy.wait(3000)
    cy.screenshot()

    cy.get('.maplibregl-ctrl-date input[type=range]').invoke('val', (new Date()).getFullYear()).trigger('input').trigger('change')
    cy.get('.date-display').should('have.value', 'present')
    cy.url().should('not.include', 'date=')
    cy.get('.date-close-btn').click()

    selectPresetOption('Speed')
    cy.url().should('include', 'tracks=speed')

    cy.wait(3000)
    cy.screenshot()

    selectPresetOption('Train protection')
    cy.url().should('include', 'tracks=train_protection')

    cy.wait(3000)
    cy.screenshot()

    selectPresetOption('Electrification')
    cy.url().should('include', 'tracks=voltage_frequency')

    cy.wait(3000)
    cy.screenshot()

    selectPresetOption('Track')
    cy.url().should('include', 'tracks=gauge')

    cy.wait(3000)
    cy.screenshot()

    selectPresetOption('Operator')
    cy.url().should('include', 'tracks=operator')

    cy.wait(3000)
    cy.screenshot()

    selectPresetOption('Routes')
    cy.url().should('include', 'tracks=routes')

    cy.wait(3000)
    cy.screenshot()
  })

  it('legend', () => {
    cy.visit('/#view=9.88/52.5134/13.4024')

    // Open legend
    cy.get('button.maplibregl-ctrl-legend').click()
    cy.get('.legend-container.open').should('be.visible')
    cy.get('.legend-item-row').should('have.length.greaterThan', 0)

    cy.wait(3000)
    cy.screenshot()

    // Close legend
    cy.get('.legend-container .btn-close').click()
    cy.get('.legend-container.open').should('not.exist')
  })

  it('search', () => {
    cy.visit('/#view=9.88/52.5134/13.4024')

    cy.get('.orm-search-input').type('berlin{enter}')

    cy.contains('.orm-search-result-item', 'Berlin Hauptbahnhof').click()

    cy.wait(3000)
    cy.screenshot()
  })

  it('search, close with Escape', () => {
    cy.visit('/#view=9.88/52.5134/13.4024')

    cy.get('.orm-search-input').type('berlin')
    cy.contains('.orm-search-result-item', 'Berlin Hauptbahnhof').should('be.visible')
    cy.get('.orm-search-input').type('{esc}')

    cy.get('.orm-search-input').should('not.be.focused').and('have.value', 'berlin')
    cy.get('.orm-search-panel').should('not.be.visible')
  })

  it('search, show on map', () => {
    cy.visit('/#view=9.88/52.5134/13.4024')

    cy.get('.orm-search-input').type('berlin{enter}')

    cy.contains('.orm-search-results-actions button', 'Show on map').click()

    cy.wait(3000)
    cy.screenshot()
  })

  it('settings', () => {
    cy.visit('/#view=9.88/52.5134/13.4024')

    cy.get('.maplibregl-ctrl-configuration').click()

    cy.get('#settings-appearance-heading').should('be.visible')
    cy.screenshot()
  })

  it('news', () => {
    cy.visit('/#view=9.88/52.5134/13.4024')

    cy.get('.maplibregl-ctrl-configuration').click()
    cy.get('#drawer-tab-news').click()

    cy.get('#news-content h5').first().should('be.visible')
    cy.screenshot()
  })

  it('about', () => {
    cy.visit('/#view=9.88/52.5134/13.4024')

    cy.get('.orm-attrib-caption-btn').click()

    cy.get('#drawer-tab-about').should('have.attr', 'aria-selected', 'true')
    cy.contains('#about-content', 'OpenStreetMap contributors').should('be.visible')
    cy.screenshot()
  })
})

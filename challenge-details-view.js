// Runs in the EA web app's main world.
// Challenge view enhancement - adds a split button for the current challenge.

if (!eafcSbcPresets._splitButtonDismissInstalled && typeof document !== 'undefined' && document.addEventListener) {
    eafcSbcPresets._splitButtonDismissInstalled = true;

    /** Collapses all open preset dropdown menus in the page. */
    eafcSbcPresets.closeSplitPresetMenus = function () {
        var wrappers = document.querySelectorAll('[data-eafc-action="split-presets"]');
        for (var i = 0; i < wrappers.length; i++) {
            var wrapper = wrappers[i];
            var menu = wrapper.querySelector('.eafc-sbc-split-menu');
            var toggle = wrapper.querySelector('button[aria-haspopup="menu"]');
            if (menu) menu.hidden = true;
            if (toggle) toggle.setAttribute('aria-expanded', 'false');
        }
    };

    document.addEventListener('click', function (event) {
        var insideSplitButton = event && event.target && event.target.closest ? event.target.closest('[data-eafc-action="split-presets"]') : null;
        if (!insideSplitButton) {
            eafcSbcPresets.closeSplitPresetMenus();
        }
    }, true);

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            eafcSbcPresets.closeSplitPresetMenus();
        }
    }, true);
}

eafcSbcPresets.hookPrototype('UTSBCSquadDetailPanelView', '_generate', null, function () {
    var root = this.getRootElement ? this.getRootElement() : this.__root;
    if (!root) { return; }

    var container = root.querySelector('.sbc-button-container');
    if (!container) { return; }
    if (container.querySelector('[data-eafc-action="split-presets"]')) {
        return;
    }

    var challengeName = eafcSbcPresets.selectedChallengeName || '';
    var matchingPresets = eafcSbcPresets.getPresetsForChallenge(challengeName);

    /**
     * Finds the "Use Squad Builder" button inside the SBC button container.
     * @returns {HTMLButtonElement|null} the button element, or null if not present
     */
    function findUseSquadBuilderButton() {
        var buttons = container.querySelectorAll('button');
        for (var i = 0; i < buttons.length; i++) {
            if (buttons[i].textContent && buttons[i].textContent.trim() === 'Use Squad Builder') {
                return buttons[i];
            }
        }
        return null;
    }

    /**
     * Wraps the EA "Use Squad Builder" button in a split-button container and injects
     * a transparent dropdown-toggle overlay on its right side.
     * @param {HTMLButtonElement} useSquadBuilderButton - EA's "Use Squad Builder" button
     * @returns {boolean} true if the split button was installed, false if the button was missing
     */
    function installSplitButton(useSquadBuilderButton) {
        if (!useSquadBuilderButton) {
            return false;
        }

        var splitButton = document.createElement('div');
        splitButton.className = 'eafc-sbc-split-button';
        splitButton.setAttribute('data-eafc-action', 'split-presets');

        var toggleButton = document.createElement('button');
        toggleButton.type = 'button';
        toggleButton.className = 'eafc-sbc-split-toggle';
        toggleButton.textContent = '▼';
        toggleButton.setAttribute('aria-haspopup', 'menu');
        toggleButton.setAttribute('aria-expanded', 'false');
        toggleButton.setAttribute('aria-label', 'More preset actions');

        var menu = document.createElement('ul');
        menu.className = 'eafc-sbc-split-menu';
        menu.setAttribute('role', 'menu');
        menu.hidden = true;

        /**
         * Opens or closes the preset dropdown menu.
         * @param {boolean} isOpen - true to open, false to close
         */
        function setMenuOpen(isOpen) {
            menu.hidden = !isOpen;
            toggleButton.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        }

        function closeMenu() {
            eafcSbcPresets.closeSplitPresetMenus();
        }

        function toggleMenu() {
            setMenuOpen(menu.hidden);
        }

        if (matchingPresets.length === 0) {
            var emptyItem = document.createElement('li');
            emptyItem.setAttribute('role', 'none');

            var emptyButton = document.createElement('button');
            emptyButton.type = 'button';
            emptyButton.className = 'eafc-sbc-split-menu-item';
            emptyButton.textContent = 'No presets for this challenge';
            emptyButton.disabled = true;

            emptyItem.appendChild(emptyButton);
            menu.appendChild(emptyItem);
        }

        matchingPresets.forEach(function (preset) {
            var item = document.createElement('li');
            item.setAttribute('role', 'menuitem');

            var presetButton = document.createElement('button');
            presetButton.type = 'button';
            presetButton.className = 'eafc-sbc-split-menu-item';
            presetButton.textContent = preset.label;

            presetButton.addEventListener('click', function () {
                eafcSbcPresets.pendingPresetRequest = {
                    challengeName: challengeName,
                    presetName: preset.label
                };
                closeMenu();
                eafcSbcPresets.simulateClick(useSquadBuilderButton);
            });

            item.appendChild(presetButton);
            menu.appendChild(item);
        });

        toggleButton.addEventListener('click', function (event) {
            event.preventDefault();
            event.stopPropagation();
            toggleMenu();
        });

        var nextSibling = useSquadBuilderButton.nextSibling;
        splitButton.appendChild(useSquadBuilderButton);
        splitButton.appendChild(toggleButton);
        splitButton.appendChild(menu);
        container.insertBefore(splitButton, nextSibling);
        return true;
    }

    var useSquadBuilderButton = findUseSquadBuilderButton();
    if (!useSquadBuilderButton) {
        if (!root.__eafcSplitButtonObserverStarted) {
            root.__eafcSplitButtonObserverStarted = true;

            if (typeof MutationObserver === 'function') {
                root.__eafcSplitButtonObserver = new MutationObserver(function () {
                    var currentButton = findUseSquadBuilderButton();
                    if (!currentButton) {
                        return;
                    }

                    if (root.__eafcSplitButtonObserver) {
                        root.__eafcSplitButtonObserver.disconnect();
                        root.__eafcSplitButtonObserver = null;
                    }
                    root.__eafcSplitButtonObserverStarted = false;
                    installSplitButton(currentButton);
                });

                root.__eafcSplitButtonObserver.observe(container, {
                    childList: true,
                    subtree: true
                });
            }
        }
        return;
    }

    installSplitButton(useSquadBuilderButton);
});
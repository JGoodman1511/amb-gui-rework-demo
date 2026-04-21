
// START OF GRID MENU DEMO

// SYSTEM CONFIGURATION MENUS
const system_parameters = {
  startFrom: { name: 'Start From', description: 'Choose how to start the system', options: ['Local','Remote','RS-485'], current: 'Local' },
  startMode: { name: 'Start Mode', description: 'Select button mode to start', options: ['2 Button','1 Button'], current: '2 Button' },
  controlFrom: {
    name: 'Control From',
    description: 'Select control input method',
    options: ['Local','Analog Input (0-10V)','Analog Input (4-20mA)','RS-485','Profile A','Profile B','Profile C','Profile D','Profile E','Profile F','Profile G','Profile H','Profile I','Profile J'],
    current: 'Local'
  },
  controlMode: { name: 'Control Mode', description: 'Choose control method', options: ['Voltage','Power'], current: 'Voltage' },
  resetFrom: { name: 'Reset From', description: 'Choose how to reset the system', options: ['Local','Remote','RS-485'], current: 'Local' },
  displayPercent: { name: 'Display%', description: 'Toggle power percentage visibility', options: ['Off','On'], current: 'On' },
  language: { name: 'Language', description: 'Select language', options: ['English','German','Spanish','French'], current: 'English' },
  temperature: { name: 'Temperature', description: 'Select temperature unit', options: ['Celsius','Fahrenheit'], current: 'Celsius' },

  startFrequency: { name: 'Start Frequency', description: 'Enter start frequency (kHz)', type: 'text', unit: 'kHz', current: '25' },
  tuneVoltage: { name: 'Percent Tune Voltage', description: 'Adjust minimum tune volts (%)', type: 'range', min: 2, max: 10, step: 1, unit: '%', current: 5 },

  autoReset: { name: 'Auto Reset', description: 'Enable or disable auto reset', options: ['Off','On'], current: 'Off' },

  analogOutCH1: {
    name: 'Analog Out CH1',
    description: 'Configure Analog Output Channel 1',
    displayKey: 'output',
    nested: {
      output: { name: 'Output', description: 'Choose the output type.', options: ['Off','Voltage','Power','Frequency','% Match'], current: 'Voltage' },
      mode: { name: 'Mode', description: 'Set the output mode.', options: ['0-10V','4-20mA'], current: '0-10V' }
    }
  },

  analogOutCH2: {
    name: 'Analog Out CH2',
    description: 'Configure Analog Output Channel 2',
    displayKey: 'output',
    nested: {
      output: { name: 'Output', description: 'Select output type', options: ['Off','Voltage','Power','Frequency','% Match'], current: 'Off' },
      mode: { name: 'Mode', description: 'Select signal mode', options: ['0-10V','4-20mA'], current: '0-10V' }
    }
  },

  rs485: {
    name: 'RS-485',
    description: 'Configure RS-485 settings',
    displayKey: 'mode',
    nested: {
      mode: { name: 'Mode', description: 'Select RS-485 mode', options: ['STANDARD','MODBUS RTU','MODBUS TCP/IP'], current: 'STANDARD' },
      baudrate: { name: 'Baudrate', description: 'Select baudrate', options: ['9600','19200','38400','57600','115200'], current: '9600' },
      address: { name: 'Address', description: 'Set node address', type: 'range', min: 1, max: 32, step: 1, current: 1 },
      multidrop: { name: 'Multi-Drop', description: 'Enable or disable multi-drop', options: ['Off','On'], current: 'Off' },
      type: { name: 'Type', description: 'Select wiring type', options: ['4-Wire','2-Wire'], current: '4-Wire' },
      terminate: { name: 'Terminate', description: 'Enable termination resistor', options: ['Off','On'], current: 'Off' }
    }
  },

  alarm: {
    name: 'Alarm',
    description: 'Alarm configuration',
    displayKey: 'mode',
    nested: {
      mode: { name: 'Alarm Mode', description: 'Select alarm mode', options: ['Off','Power','% Match'], current: 'Power' },
      low: { name: 'Alarm Low', description: 'Set low alarm threshold', type: 'text', current: '0.0' },
      high: { name: 'Alarm High', description: 'Set high alarm threshold', type: 'text', current: '10.0' },
      delay: { name: 'Alarm Delay', description: 'Set delay before alarm triggers (s)', type: 'text', unit: 's', current: '0' },
      alertOut: { name: 'Alert Digital Out', description: 'Enable digital alert output', options: ['No','Yes'], current: 'No' },
      heatOffFault: { name: 'Alert Heat Off Fault', description: 'Enable heat off fault alert', options: ['No','Yes'], current: 'No' },
      latch: { name: 'Latch Alarm', description: 'Enable alarm latching', options: ['No','Yes'], current: 'No' }
    }
  },

  matchResolution: { name: '% Match Resolution', description: 'Set match resolution', options: ['1%','0.1%'], current: '1%' },

  lockPanel: {
    name: 'Lock Panel',
    description: 'Lock front panel interface',
    displayKey: 'lockMode',
    nested: {
      lockMode: { name: 'Lock Mode', description: 'Turn on or off the lock screen functionality', options: ['Off','On'], current: 'Off' },
      createCode: { name: 'Create Lock Code', description: 'Set or change the lock code', type: 'text', current: '39889' },
      systemConfig: { name: 'System Config', description: 'Access to system configuration', options: ['Allow','Lock'], current: 'Allow' },
      workheadConfig: { name: 'Workhead Config', description: 'Access to workhead configuration', options: ['Allow','Lock'], current: 'Allow' },
      setpointAdjust: { name: 'Setpoint Adjust', description: 'Access to setpoint adjustment', options: ['Allow','Lock'], current: 'Allow' },
      timeAdjust: { name: 'Time Adjust', description: 'Access to time adjustment', options: ['Allow','Lock'], current: 'Allow' },
      clearFaults: { name: 'Clear Last Faults', description: 'Access to clear last faults', options: ['Allow','Lock'], current: 'Allow' },
      editFiles: { name: 'Edit Files', description: 'Access to edit files', options: ['Allow','Lock'], current: 'Allow' },
      hostClient: { name: 'Host Client', description: 'Access to host/client functions', options: ['Allow','Lock'], current: 'Allow' },
      throughHeating: { name: 'Through Heating', description: 'Access to through heating', options: ['Allow','Lock'], current: 'Allow' }
    }
  },

  advancedSettings: {
    name: 'Advanced Settings',
    description: 'Configure advanced features',
    hideValue: true,
    advanced: true,
    nested: {
      precharge: { name: 'Precharge', type: 'range', min: 10, max: 100, step: 10, unit: '%', current: 50 },
      testDigitalIO: { name: 'Test Digital I/O', description: '', current: '' },
      sdCardUtilities: { name: 'SD Card Utilities', description: '', current: '' },
      tunerSpeed: { name: 'Tuner Speed', type: 'range', min: 1, max: 9, step: 1, current: 5 },
      rampSpeed: { name: 'Ramp Speed', type: 'range', min: 1, max: 9, step: 1, current: 5 },
      analogInput2: { name: 'Analog Input 2', options: ['0-10V','4-20mA'], current: '0-10V' },
      renewTunerSpeed0: { name: 'Renew tuner speed 0', description: '', current: '' },
      autoresetFlowFaults: { name: 'Autoreset Flow Faults', options: ['Off','On'], current: 'Off' },
      igbtMaxTemp: { name: 'IGBT Max Temp', type: 'text', current: 130 },
      vmaxRatioAdjust: { name: 'Vmax ratio adjust', description: '', current: '' },
      initializeAdam: { name: 'Initialize Adam', description: '', current: '' },
      arcFilter: { name: 'Arc Filter', options: ['Off','On'], current: 'Off' },
      coilGroundMode: { name: 'Coil Ground Mode', options: ['0','1'], current: '0' },
      capVoltsFault: { name: 'Cap Volts Fault', options: ['Off','On'], current: 'Off' }
    }
  }
};


// WORKHEAD MENUS 
const workhead_parameters = {
  tapNumber: {
    name: 'Tap Number',
    description: 'Select the current RF transformer tap configuration',
    options: ['8','9','10','11','12','13','14','15','17','18'],
    current: '8'
  },
  maxWorkheadVoltage: {
    name: 'Max Workhead Voltage',
    description: 'Enter the max workhead voltage (V)',
    unit: 'V',
    type: 'text',
    current: '700'
  },
  capRolloffFreq: {
    name: 'Cap Rolloff Freq',
    description: 'Enter the capacitor rolloff frequency (kHz)',
    unit: 'kHz',
    type: 'text',
    current: '15.0'
  },
  capMaxVoltage: {
    name: 'Cap Max Voltage @ 40kHz', // FIXED FOR MVP
    description: 'Enter the capacitor max voltage (V)',
    unit: 'V',
    type: 'text',
    current: '700'
  },
  advancedWorkheadSettings: {
    name: 'Advanced Workhead Settings',
    description: 'Configure advanced workhead features',
    hideValue: true,
    advanced: true,
    nested: {
      stepRatio: { name: 'Step Ratio', type: 'text', current: '1.0' },
      stepLocation: { name: 'Step Location', options: ['None','Transformer','Workhead'], current: 'None' },
      imtInstalled: { name: 'IMT Installed', options: ['No','Yes'], current: 'No' }
    }
  }
};

/************************************************************
 *  MENU FACTORY (scoped to a "screens" set)
 ************************************************************/
function createMenu({
  params,
  namespace,
  mainGridEl,
  screens,          // { mainScreenEl, parameterScreenEl, allScreens, paramNameEl, paramDescEl, paramOptionsEl, backBtnEl }
  getUnitForNested = defaultGetUnitForNested,
  getUnitForTopLevel = () => ""
}) {
  function show(screenEl) {
    screens.allScreens.forEach(s => s.classList.remove("active"));
    screenEl.classList.add("active");
  }

  function idForValue(key) {
    return `value-${namespace}-${key}`;
  }

  function idForNestedValue(parentKey, nestedKey) {
    return `value-${namespace}-${parentKey}-${nestedKey}`;
  }

  function formatTopValue(key, param) {
    if (param.hideValue) return "";
    if (param.nested) {
      const dk = param.displayKey || Object.keys(param.nested)[0];
      return dk && param.nested[dk] ? String(param.nested[dk].current ?? "") : "";
    }
    const unit = getUnitForTopLevel(params, key) || param.unit || "";
    const v = param.current ?? "";
    return `${v}${unit ? " " + unit : ""}`.trim();
  }

  function formatNestedValue(parentKey, nestedKey, nestedParam) {
    const unit = getUnitForNested(params, parentKey, nestedKey) || nestedParam.unit || "";
    const v = nestedParam.current ?? "";
    return `${v}${unit ? " " + unit : ""}`.trim();
  }

  function renderMainButtons() {
    mainGridEl.innerHTML = "";

    for (const key in params) {
      const param = params[key];

      const tile = document.createElement("div");
      tile.className = "option-button";
      if (param.advanced) {
         tile.classList.add("advanced");
        }
      tile.onclick = () => openParameterMenu(key);

      const label = document.createElement("div");
      label.className = "label";
      label.innerText = param.name;

      const value = document.createElement("div");
      value.className = "value";
      value.id = idForValue(key);
      value.innerText = formatTopValue(key, param);

      tile.appendChild(label);
      tile.appendChild(value);
      mainGridEl.appendChild(tile);
    }
  }

  function openParameterMenu(paramKey) {
    const param = params[paramKey];

    screens.paramNameEl.innerText = param.name;
    screens.paramDescEl.innerText = param.description || "";
    screens.paramOptionsEl.innerHTML = "";

    if (param.nested) {
      const submenu = document.createElement("div");
      submenu.className = "options-grid";

      for (const nestedKey in param.nested) {
        const nested = param.nested[nestedKey];

        const tile = document.createElement("div");
        tile.className = "option-button";
        if (nested.advanced) {
         tile.classList.add("advanced");
        }
        tile.onclick = () => openNestedParameter(paramKey, nestedKey);

        const label = document.createElement("div");
        label.className = "label";
        label.innerText = nested.name;

        const value = document.createElement("div");
        value.className = "value";
        value.id = idForNestedValue(paramKey, nestedKey);
        value.innerText = formatNestedValue(paramKey, nestedKey, nested);

        tile.appendChild(label);
        tile.appendChild(value);
        submenu.appendChild(tile);
      }

      screens.paramOptionsEl.appendChild(submenu);
      show(screens.parameterScreenEl);
      return;
    }

    if (param.options) {
      param.options.forEach(opt => {
        const btn = document.createElement("button");
        btn.innerText = opt;
        btn.classList.toggle("highlight-selected", opt === param.current);
        btn.classList.toggle("unselected", opt !== param.current);

        btn.onclick = () => {
          param.current = opt;
          const top = document.getElementById(idForValue(paramKey));
          if (top) top.innerText = formatTopValue(paramKey, param);
          show(screens.mainScreenEl);
        };

        screens.paramOptionsEl.appendChild(btn);
      });

      show(screens.parameterScreenEl);
      return;
    }

    if (param.type === "text") {
      renderTextEntry(screens.paramOptionsEl, param, {
        onEnter: (val) => {
          param.current = val;
          const top = document.getElementById(idForValue(paramKey));
          if (top) top.innerText = formatTopValue(paramKey, param);
          show(screens.mainScreenEl);
        }
      });
      show(screens.parameterScreenEl);
      return;
    }

    if (param.type === "range") {
      renderRangeEntry(screens.paramOptionsEl, param, {
        onEnter: (val) => {
          param.current = val;
          const top = document.getElementById(idForValue(paramKey));
          if (top) top.innerText = formatTopValue(paramKey, param);
          show(screens.mainScreenEl);
        }
      });
      show(screens.parameterScreenEl);
      return;
    }

    show(screens.parameterScreenEl);
  }

  function openNestedParameter(parentKey, nestedKey) {
    const nested = params[parentKey].nested[nestedKey];

    screens.paramNameEl.innerText = nested.name;
    screens.paramDescEl.innerText = nested.description || "";
    screens.paramOptionsEl.innerHTML = "";

    if (nested.options) {
      nested.options.forEach(opt => {
        const btn = document.createElement("button");
        btn.innerText = opt;
        btn.classList.toggle("highlight-selected", opt === nested.current);
        btn.classList.toggle("unselected", opt !== nested.current);

        btn.onclick = () => {
          nested.current = opt;
          refreshNestedAndParent(parentKey, nestedKey);
          openParameterMenu(parentKey);
        };

        screens.paramOptionsEl.appendChild(btn);
      });

      show(screens.parameterScreenEl);
      return;
    }

    if (nested.type === "text") {
      renderTextEntry(screens.paramOptionsEl, nested, {
        onEnter: (val) => {
          nested.current = val;
          refreshNestedAndParent(parentKey, nestedKey);
          openParameterMenu(parentKey);
        }
      });
      show(screens.parameterScreenEl);
      return;
    }

    if (nested.type === "range") {
      renderRangeEntry(screens.paramOptionsEl, nested, {
        onEnter: (val) => {
          nested.current = val;
          refreshNestedAndParent(parentKey, nestedKey);
          openParameterMenu(parentKey);
        }
      });
      show(screens.parameterScreenEl);
      return;
    }

    show(screens.parameterScreenEl);
  }

  function refreshNestedAndParent(parentKey, nestedKey) {
    const nested = params[parentKey].nested[nestedKey];
    const nestedEl = document.getElementById(idForNestedValue(parentKey, nestedKey));
    if (nestedEl) nestedEl.innerText = formatNestedValue(parentKey, nestedKey, nested);

    const parent = params[parentKey];
    const dk = parent.displayKey || Object.keys(parent.nested)[0];
    if (dk === nestedKey) {
      const top = document.getElementById(idForValue(parentKey));
      if (top) top.innerText = formatTopValue(parentKey, parent);
    }
  }

  // Wire the Back button for THIS menu instance
  if (screens.backBtnEl) {
    screens.backBtnEl.onclick = () => show(screens.mainScreenEl);
  }

  return {
    render: renderMainButtons,
    showMain: () => show(screens.mainScreenEl),
    open: openParameterMenu
  };
}


/************************************************************
 *  INPUT WIDGETS
 ************************************************************/
function renderTextEntry(containerEl, param, { onEnter }) {
  containerEl.innerHTML = "";

  // Generate an ID (just for development -- use actual backend IDs)
  const inputId = `keypad-${param.name.replace(/\s+/g, "_")}`;

  const input = document.createElement("input");
  input.type = "text";
  input.id = inputId;
  input.value = param.current ?? "";
  input.readOnly = true;

  containerEl.appendChild(input);

  // Open global keypad
  input.addEventListener("click", () => {
    editValue1(inputId);
  });

  const enterBtn = document.createElement("button");
  enterBtn.className = "enter-button";
  enterBtn.innerText = "Enter";

  enterBtn.onclick = () => {
    // Pull value FROM keypad
    const keypadValue = document.getElementById("numValue")?.value ?? input.value;
    input.value = keypadValue;
    onEnter(keypadValue);
  };

  containerEl.appendChild(enterBtn);
}


function renderRangeEntry(containerEl, param, { onEnter }) {
  containerEl.innerHTML = "";

  const unit = param.unit ? ` ${param.unit}` : "";
  const label = document.createElement("div");
  label.innerText = `${param.current ?? ""}${unit}`;

  const input = document.createElement("input");
  input.type = "range";
  input.min = param.min;
  input.max = param.max;
  input.step = param.step;
  input.value = param.current;

  input.oninput = () => {
    label.innerText = `${input.value}${unit}`;
  };

  containerEl.appendChild(label);
  containerEl.appendChild(input);

  const enterBtn = document.createElement("button");
  enterBtn.className = "enter-button";
  enterBtn.innerText = "Enter";
  enterBtn.onclick = () => onEnter(input.value);
  containerEl.appendChild(enterBtn);
}


/************************************************************
 *  UNIT RULES (nested special cases)
 ************************************************************/
function defaultGetUnitForNested(allParams, parentKey, nestedKey) {
  const nested = allParams[parentKey]?.nested?.[nestedKey];
  if (nested?.unit) return nested.unit;

  if (parentKey === "alarm" && (nestedKey === "low" || nestedKey === "high")) {
    const mode = allParams.alarm?.nested?.mode?.current;
    return mode === "Power" ? "kW" : "%";
  }

  if (parentKey === "advancedSettings" && nestedKey === "igbtMaxTemp") {
    return allParams.temperature?.current === "Fahrenheit" ? "°F" : "°C";
  }

  return "";
}


/************************************************************
 *  INIT: Build BOTH menus (Sys1Cfg + WhdCfg)
 ************************************************************/

// Sys1Cfg screens (your existing IDs)
const sysScreens = {
  allScreens: Array.from(document.querySelectorAll("#Sys1Cfg .screen")),
  mainScreenEl: document.querySelector("#Sys1Cfg #mainScreen"),
  parameterScreenEl: document.querySelector("#Sys1Cfg #parameterScreen"),
  paramNameEl: document.querySelector("#Sys1Cfg #param-name"),
  paramDescEl: document.querySelector("#Sys1Cfg #param-desc"),
  paramOptionsEl: document.querySelector("#Sys1Cfg #param-options"),
  backBtnEl: document.querySelector("#Sys1Cfg .back-button") // rewire it (ignores inline onclick)
};

const systemMenu = createMenu({
  params: system_parameters,
  namespace: "system",
  mainGridEl: document.querySelector("#Sys1Cfg #main-grid"),
  screens: sysScreens
});
systemMenu.render();
systemMenu.showMain();


// WhdCfg screens (new IDs with -whd suffix)
const whdScreens = {
  allScreens: Array.from(document.querySelectorAll("#WhdCfg .screen")),
  mainScreenEl: document.querySelector("#WhdCfg #mainScreen-whd"),
  parameterScreenEl: document.querySelector("#WhdCfg #parameterScreen-whd"),
  paramNameEl: document.querySelector("#WhdCfg #param-name-whd"),
  paramDescEl: document.querySelector("#WhdCfg #param-desc-whd"),
  paramOptionsEl: document.querySelector("#WhdCfg #param-options-whd"),
  backBtnEl: document.querySelector("#WhdCfg #backBtn-whd")
};

const workheadMenu = createMenu({
  params: workhead_parameters,
  namespace: "workhead",
  mainGridEl: document.querySelector("#WhdCfg #main-grid-whd"),
  screens: whdScreens
});
workheadMenu.render();
workheadMenu.showMain();

function openStatusTab(tabId) {
  // 1. Select all content divs
  const allTabs = document.querySelectorAll('.status-tab');
  
  // 2. Hide all of them by removing the 'active' class
  allTabs.forEach(tab => {
    tab.classList.remove('active');
  });

  // 3. Show the specific one that was clicked
  document.getElementById(tabId).classList.add('active');
}








// END OF GRID MENU DEMO







//********** Example to show or hide status indicators. The controller will send status. 
showImage("readyImg");
showImage("heatOnImg");
showFaultImage("Caution_Yellow.png");
showFaultImage("Caution_Red.png");
hideImage("readyImg");
hideImage("heatOnImg");
hideImage("faultImg");
//********** end of example to show and hide status indicators


//********** Example to show how to set the lower case timer mode on left side of the HOME page. The controller will send the time_mode
let time_mode = "counter";
//********** end of time_mode example 


//********** Examples of displaying time
//let time_display = "0.0 s";
let time_display = "000d: 00h: 00m 00.00s";
//document.getElementById('timeElapsed').innerHTML = '<span class="large-home-text">' + time_display + '</span> ' + '<span class="small-home-text">' + time_mode + '</span>';

document.getElementById('timeElapsed').innerHTML =
    '<span class="large-home-text">' + time_display + '</span><br>' +
    '<span class="small-home-text">' + time_mode + '</span><br>';
//********** end of timer examples


//********** Example to show how to change Voltage and Power font sizes on the HOME screen. Power control font is large when in power control. Voltage font is large in voltage control. 
// reminder: remove test code that allows interlock reset and the faults tab to change font sizes
VoltageFontSize();  // makes voltage large and power small
PowerFontSize();	// makes power large and voltage small
DefaultFontSize();	// makes power and voltage both small
//********** end of font examples


//********** Example to set temperature units to F or C
let datatempSec = "101";
let tempUnits = ' °F';
//document.getElementById('tempSec').textContent = datatempSec + tempUnits;
//tempUnits = ' °C';
//document.getElementById('tempSec').textContent = data.tempSec + tempUnits;
//********** end of temperature units code

let previous_ilock_fault = 0;
let previous_ilock_reset_req = 0;


//********** Example of sending text strings with line breaks to the SYS STAT tab or the FAULTS tab
//document.getElementById('Faults_text').innerHTML = "<br>Fault 1 detected<br><br>Fault 2 detected<br><br>Fault 3 detected<br><br>Fault 4 detected<br><br>Fault 5 detected<br><br>Fault 6 detected<br><br>Fault 7 detected";
//document.getElementById('Faults_text').innerHTML += "<br><br>New Fault detected";
//openTab(null, 'Faults');

//document.getElementById('Stats_text').innerHTML = "<br>SYS STAT line 1<br><br>SYS STAT line 2<br><br>SYS STAT line 3<br><br>SYS STAT line 4<br><br>SYS STAT line 5<br><br>SYS STAT line 6<br><br>SYS STAT line 7";
//********** End of example

var ilock_fault = 0;
var ilock_reset_req = 0;
var status_ind = 0;

var isWebSocketInitialized = false; // Flag to check if WebSocket is initialized
var isFirstTimeEntryDone = false;   // variable to make changes during bootup which should occur only 1 time

//Reference voltages with respective to Tap value
var REF_VOLTAGE_FOE_TAP_8 = 420;
var REF_VOLTAGE_FOE_TAP_9 = 475;
var REF_VOLTAGE_FOE_TAP_10 = 540;
var REF_VOLTAGE_FOE_TAP_11 = 585;
var REF_VOLTAGE_FOE_TAP_12 = 650;
var REF_VOLTAGE_FOE_TAP_13 = 705;
var REF_VOLTAGE_FOE_TAP_14 = 755;
var REF_VOLTAGE_FOE_TAP_15 = 810;
var REF_VOLTAGE_FOE_TAP_17 = 930;

// Setpoint object
const setPoint = {
    volt: 0,

    // Set the new voltage
    setVolt(newVolt) {
        this.volt = newVolt;
    },

    // Retrieve the voltage value
    getVolt() {
        return this.volt;
    }
};

const timer = {
    timer_ms: 0,
    timer_s: 0,
    timer_m: 0,
    timer_h: 0,
    on_cycle_ms: 0,
    on_cycle_s: 0,
    on_cycle_m: 0,
    on_cycle_h: 0,
    off_cycle_ms: 0,
    off_cycle_s: 0,
    off_cycle_m: 0,
    off_cycle_h: 0,
    heat_cycles: 0,
    timer_mode: 0,


    getTimerMs() {
        return this.timer_ms;
    },

    getTimerS() {
        return this.timer_s;
    },

    getTimerM() {
        return this.timer_m;
    },

    getTimerH() {
        return this.timer_h;
    },

    getOnCycleMs() {
        return this.on_cycle_ms;
    },
    getOnCycleS() {
        return this.on_cycle_s;
    },
    getOnCycleM() {
        return this.on_cycle_m;
    },
    getOnCycleH() {
        return this.on_cycle_h;
    },

    getOffCycleMs() {
        return this.off_cycle_ms;
    },
    getOffCycleS() {
        return this.off_cycle_s;
    },
    getOffCycleM() {
        return this.off_cycle_m;
    },
    getOffCycleH() {
        return this.off_cycle_h;
    },

    getHeatCycles() {
        return this.heat_cycles;
    },

    getTimerMode() {
        return this.timer_mode;
    },

    setTimerMs(timer_ms) {
        this.timer_ms = timer_ms;
    },

    setTimerS(timer_s) {
        this.timer_s = timer_s;
    },

    setTimerM(timer_m) {
        this.timer_m = timer_m;
    },

    setTimerH(timer_h) {
        this.timer_h = timer_h;
    },
    setOnCycleS(on_cycle_s) {
        this.on_cycle_s = on_cycle_s;
    },

    setOnCycleMs(on_cycle_ms) {
        this.on_cycle_ms = on_cycle_ms;
    },

    setOnCycleM(on_cycle_m) {
        this.on_cycle_m = on_cycle_m;
    },

    setOnCycleH(on_cycle_h) {
        this.on_cycle_h = on_cycle_h;
    },

    setOffCycleMs(off_cycle_ms) {
        this.off_cycle_ms = off_cycle_ms;
    },

    setOffCycleS(off_cycle_s) {
        this.off_cycle_s = off_cycle_s;
    },

    setOffCycleM(off_cycle_m) {
        this.off_cycle_m = off_cycle_m;
    },

    setOffCycleH(off_cycle_h) {
        this.off_cycle_h = off_cycle_h;
    },

    setHeatCycles(heat_cycles) {
        this.heat_cycles = heat_cycles;
    },

    setTimerMode(timer_mode) {
        this.timer_mode = timer_mode;
    }


};



// hide or show status images at the top of the page 
function showImage(imageId) {
    document.getElementById(imageId).style.visibility = 'visible'; // or 'inline' depending on your layout
}

function showFaultImage(imageName) {
    var imgElement = document.getElementById("faultImg");
    imgElement.src = imageName;  // Set the new image source
    imgElement.style.visibility = "visible";  // Make sure the image is visible
}

function hideImage(imageId) {
    document.getElementById(imageId).style.visibility = 'hidden';
}
// end of code to show or hide status images at the top of the page

function readDisplayText(displayId) {
    const el = document.getElementById(displayId);
    if (!el) {
        console.error(`No element with id "${el}"`);
        return NaN;
    }
    const raw = el.textContent.trim();
    console.log(`Raw Text: "${raw}"`);

    const textVal = parseFloat(raw);
    return isNaN(textVal) ? 0 : textVal;
}

/* Start of keypad code */
var currentEditingValueId = '';

// const setPointValue = document.getElementById('set_volt').innerText;

function editValue1(valueId) {
    let currentValue = 0;
    let keypad = document.getElementById('numericKeypad');
    let numValue = document.getElementById('numValue');
    

    if (valueId === 'set_volt') {
        currentValue = setPoint.getVolt();
    }
    else {
        currentValue = document.getElementById(valueId).value;
    }

    currentEditingValueId = valueId;

    numValue.value = currentValue; // Set current value in the input field
    keypad.style.display = 'block'; // Show the keypad

    // Remove readonly to allow custom input
    document.getElementById(valueId).removeAttribute('readonly');
    document.getElementById(valueId).focus();


    // Prevent default OS keyboard from appearing
    setTimeout(() => {
        document.getElementById(valueId).setAttribute('readonly', true);
    }, 100);

}

function keypadInput(value) {
    var input = document.getElementById('numValue');
    input.value += value;
}

function clearInput() {
    var input = document.getElementById('numValue');
    input.value = '';
}


function submitValue() {
    var keypad_input = document.getElementById('numValue');
    const ele = document.getElementById(currentEditingValueId);
    let clamped_val = Number(keypad_input.value);

    if (currentEditingValueId) {
        if (document.getElementById(currentEditingValueId).tagName === 'INPUT') {
            if (ele.hasAttribute('min') && ele.hasAttribute('max')) {
                const min = Number(ele.min);
                const max = Number(ele.max);

                if (ele.value === '' && isNaN(clamped_val)) {
                    ele.value = "";
                    return;
                }

                if (clamped_val < min) {
                    clamped_val = min;
                }
                if (clamped_val > max) {
                    clamped_val = max;
                }

                if (clamped_val !== Number(ele.value)) {
                    ele.value = clamped_val;
                }
            }
            else {
                ele.value = clamped_val;
            }
        }
        else {
            document.getElementById(currentEditingValueId).textContent = parseFloat(keypad_input.value).toFixed(1);
        }
        if (currentEditingValueId === 'set_volt') {
            // Limiting the Power input value to 50 not more than that.
            const controlModeValue = document.getElementById('control_mode').value;
            if (controlModeValue == 1) {
                //rounding up the value
                keypad_input.value = Math.round(Number(keypad_input.value));
                if (keypad_input.value > 50) keypad_input.value = 50;
                home_report(keypad_input.value);
            }
            else if (controlModeValue == 0) {
                // the Input setpoint value should be based on the Tap value
                // it shouldn't be more than reference voltage of the 'tap' value
                var tapValue = document.getElementById('tap').value;
                if (tapValue == 8) {
                    if (keypad_input.value > REF_VOLTAGE_FOE_TAP_8) {
                        keypad_input.value = REF_VOLTAGE_FOE_TAP_8;
                    }
                }
                else if (tapValue == 9) {
                    if (keypad_input.value > REF_VOLTAGE_FOE_TAP_9) {
                        keypad_input.value = REF_VOLTAGE_FOE_TAP_9;
                    }
                }
                else if (tapValue == 10) {
                    if (keypad_input.value > REF_VOLTAGE_FOE_TAP_10) {
                        keypad_input.value = REF_VOLTAGE_FOE_TAP_10;
                    }
                }
                else if (tapValue == 11) {
                    if (keypad_input.value > REF_VOLTAGE_FOE_TAP_11) {
                        keypad_input.value = REF_VOLTAGE_FOE_TAP_11;
                    }
                }

                else if (tapValue == 12) {
                    if (keypad_input.value > REF_VOLTAGE_FOE_TAP_12) {
                        keypad_input.value = REF_VOLTAGE_FOE_TAP_12;
                    }
                }
                else if (tapValue == 13) {
                    if (keypad_input.value > REF_VOLTAGE_FOE_TAP_13) {
                        keypad_input.value = REF_VOLTAGE_FOE_TAP_13;
                    }
                }

                else if (tapValue == 14) {
                    if (keypad_input.value > REF_VOLTAGE_FOE_TAP_14) {
                        keypad_input.value = REF_VOLTAGE_FOE_TAP_14;
                    }
                }
                else if (tapValue == 15) {
                    if (keypad_input.value > REF_VOLTAGE_FOE_TAP_15) {
                        keypad_input.value = REF_VOLTAGE_FOE_TAP_15;
                    }
                }
                else if (tapValue == 17) {
                    if (keypad_input.value > REF_VOLTAGE_FOE_TAP_17) {
                        keypad_input.value = REF_VOLTAGE_FOE_TAP_17;
                    }
                }
                else {
                    keypad_input.value = 100;
                }

                setPoint.setVolt(keypad_input.value);
                home_report(setPoint.getVolt());
            }
        }
        document.getElementById('numericKeypad').style.display = 'none';
    }
}

function cancelKeypad() {
    document.getElementById('numericKeypad').style.display = 'none';
}

function backspace() {
    var input = document.getElementById('numValue');
    input.value = input.value.slice(0, -1);
}
/* End of keypad code */

/* Code to open tabs when they are clicked */
function openTab(evt, tabName) {
    var i, tabButtons;

    document.getElementById('numericKeypad').style.display = 'none';

    tab_container = document.getElementsByClassName("tab_container");
    for (i = 0; i < tab_container.length; i++) {
        tab_container[i].style.display = "none";
    }

    tabButtons = document.getElementsByClassName("tab-button");
    for (i = 0; i < tabButtons.length; i++) {
        tabButtons[i].className = tabButtons[i].className.replace(" active", "");
    }

    document.getElementById(tabName).style.display = "block";
    if (evt) {
        evt.currentTarget.className += " active";
    } else {
        document.querySelector(`button[onclick="openTab(event, 'Home')"]`).className += " active";
    }

    if (tabName === 'Sys1Cfg') {
        getRequestSysCfgHandler('http://192.168.5.102/system-1-configuration.cgi');
    }

    if (tabName === 'Sys2Cfg') {
        getRequestSys2CfgHandler('http://192.168.5.102/system-2-configuration.cgi');
    }

    if (tabName === 'IntlockRst') {
        intlock_report();
    }

    if (tabName === 'WhdCfg') {
        getRequestWrkHdCfgHandler('http://192.168.5.102/workhead-configuration.cgi')
    }

    if (tabName === 'Faults') {
        document.getElementById("myCheckbox").checked = false;    // always uncheck box when form is opened
    }

    if (tabName === 'Home' && !isWebSocketInitialized) {
        initWebSocket();
        getRequestHome('http://192.168.5.102/home-configuration.cgi');
        getRequestTimer('http://192.168.5.102/timer-configuration.cgi');
        isWebSocketInitialized = true; // Set the flag to true after initializing WebSocket
    }

    if (tabName === "HiddenTab") {
        getRequestTimer('http://192.168.5.102/timer-configuration.cgi')
    }

    document.getElementById('hiddenTabButton').style.display = "none";  // hides the tab
}
/* End of code to open tabs */

let socket = null;
// let intervalId = null;

/* Initialize WebSocket and define a function to receive WebSocket data */
function initWebSocket() {
    if (!window.WebSocket) {
        logToConsole('<span style="color: red;"><strong>Error:</strong> This browser does not have support for WebSocket</span>');
        return;
    }

    if (socket) {
        console.log("Closing existing WebSocket before reconnecting...");
        socket.onopen = null;
        socket.onmessage = null;
        socket.onclose = null;
        socket.onerror = null;
        socket.close(); // Close the old WebSocket		
    }

    const wsUri = "ws://192.168.5.102/home";
    console.log("Creating a new WebSocket connection...");
    socket = new WebSocket(wsUri);

    socket.onopen = function (event) {
        console.log("WebSocket connection opened");
        socket.send("open");
    };

    socket.onmessage = function (event) {
        // console.log("Message received: " + event.data);
        const data = JSON.parse(event.data);

        document.getElementById('avgPower').textContent = data.avgPower + " kW";

        document.getElementById('tankVolts').textContent = data.tankVolts + " V";
        console.log("Tank volts: " + data.tankVolts);

        time_display = parseFloat(data.timeElapsed).toFixed(2) + ' s';

        // document.getElementById('timeElapsed').innerHTML = '<span class="large-home-text">' + time_display + '</span> <span class="small-home-text">counter</span>';

        document.getElementById('timeElapsed').innerHTML = '<span class="large-home-text">' + time_display + '</span> ' + '<span class="small-home-text">' + time_mode + '</span>';

        document.getElementById('tuneFreq').textContent = parseFloat(data.tuneFreq).toFixed(2) + ' kHz';

        document.getElementById('match').textContent = data.match + ' %';

        document.getElementById('vMax').textContent = data.vMax;

        document.getElementById('whMax').textContent = data.whMax;

        document.getElementById('whTap').textContent = data.whTap;

        //document.getElementById('tempFet').textContent = data.tempFet + tempUnits;

        document.getElementById('tempFet').textContent = data.tempFet;

        document.getElementById('tempInlet').textContent = data.tempInlet + ' °F';

        document.getElementById('pressureIn').textContent = data.pressureIn + ' PSI';

        document.getElementById('pressureOut').textContent = data.pressureOut + ' PSI';

        //document.getElementById('tempChoke').textContent =  data.tempChoke + ' °F';

        //document.getElementById('tempPrim').textContent =  data.tempPrim + ' °F';

        //document.getElementById('tempSec').textContent =  data.tempSec + ' °F';

        document.getElementById('tempChoke').textContent = data.tempChoke + '[ ' + data.tempChoke_Thermist + ']°F';

        document.getElementById('tempPrim').textContent = data.tempPrim + '[ ' + data.tempPrim_Thermist + ']°F';

        document.getElementById('tempSec').textContent = data.tempSec + '[ ' + data.tempSec_Thermist + ']°F';

        document.getElementById('Faults_text').innerHTML = data.Faults_text;

        document.getElementById('Stats_text').innerHTML = data.Stats_text;

        document.getElementById('io_ver').textContent = data.io_ver;

        document.getElementById('driver_ver').textContent = data.driver_ver;

        document.getElementById('main_ver').textContent = data.main_ver;

        //read interlock faults - do this before reading non-interlock faults

        const faultMessages = {
            0: "",
            "01": "24Vdc that powers the safety circuit is missing. Check J7 pins 1 and 2 on the Control PCB. - ERROR SAFETY_24V_MON",
            "02": "Display E-STOP is open. Check J6 pins 1 and 2 on the Control PCB. - ERROR DISP_ESTOP",
            "03": "Local E-STOP is open. Check J9 pins 1 and 2 on the Control PCB. - ERROR LOCAL_ESTOP",
            "04": "SYSTEM DOOR is open. Check J11 pins 1 and 2 on the Control PCB. - ERROR SYSTEM_DOOR",
            "05": "External E-STOP is open. Check TB1 pins 7-8 and TB3 pins 16-17 on the Customer IO PCB. - ERROR EXT_ESTOP",
            "06": "Workhead interlock is open. Check TB2 pins 7-8 on the Customer IO PCB. - ERROR WHD_ILOCK",
            "07": "Low water flow in Workhead Caps (Flow Switch #1)",
            "08": "Low water flow in Workhead Coil (Flow Switch #2)",
            "09": "Low water flow in Workhead Caps (Flow Switch #1)  && Workhead Coil (Flow Switch #2)",
            "10": "Low incoming water pressure",
            "11": "Low differential water pressure",
            "12": "Warning - High incoming water pressure",
            "13": "Warning - Low Differential water pressure "
        };

        // Example: ilock_fault is an array of 100 numbers
        var ilock_fault = data.ilock_fault;
        var faultMessagesToShow = "";
        let pressureInYellow = false;
        let pressureOutYellow = false;
        let pressureInRed = false;
        let pressureOutRed = false;


        for (var i = 0; i < ilock_fault.length; i += 2) {

            // Convert numbers to strings and pad with 0
            var firstDigit = ilock_fault[i].toString().padStart(1, '0');
            var secondDigit = ilock_fault[i + 1].toString().padStart(1, '0');

            // Concatenate to form a code string
            var code = firstDigit + secondDigit;

            if (code == "11") {
                pressureInRed = true;
                pressureOutRed = true;
            } else if (code === "12") {
                pressureInYellow = true;
            } else if (code === "13") {
                pressureInYellow = true;
                pressureOutYellow = true;
            }


            // Check if code exists in faultMessages
            if (faultMessages.hasOwnProperty(code)) {
                faultMessagesToShow += faultMessages[code] + "\n";
            } else {
                faultMessagesToShow += `Unknown fault detected for code ${code} Please check the system \n`;
            }
        }


        if (faultMessagesToShow.trim() === "") {
            faultMessagesToShow = "No faults detected.";
        }

        // Apply colors after loop
        document.getElementById("PRESSUREIN").style.color =
            pressureInRed ? "red" :
                pressureInYellow ? "yellow" :
                    "white";

        document.getElementById("PRESSUREOUT").style.color =
            pressureOutRed ? "red" :
                pressureOutYellow ? "yellow" :
                    "white";


        document.getElementById("Faults_text").textContent = faultMessagesToShow;


        // Only open the Faults tab if there's a new fault message (not for ilock_fault 0 or repeated faults)
        if (ilock_fault !== 0 && ilock_fault != previous_ilock_fault && ilock_reset_req == 0) {
            openTab(null, 'Faults');
        }


        // Update the previous_ilock_fault to the current value for the next check
        previous_ilock_fault = ilock_fault;
        //End of reading interlock faults

        //read interlock reset  
        ilock_reset_req = data.ilock_reset_req;
        if (ilock_reset_req == 0) {
            document.getElementById("tab-button-ilock").style.setProperty("display", "none"); // hide the interlock reset tab button
        } else if (ilock_reset_req == 1) {
            document.getElementById("tab-button-ilock").style.setProperty("display", "block"); // show the interlock reset tab button
            document.getElementById('Faults_text').innerHTML = "<br>An Interlock reset is required to resume heating<br>";
            if (previous_ilock_reset_req == 0) {
                openTab(null, 'Faults');
            }
        }
        previous_ilock_reset_req = ilock_reset_req;

        // Read status indicators
        const status_ind = data.status_ind;
        //const border = document.getElementById("animated-border");


        // (status_ind & 1) ? showImage("readyImg") : hideImage("readyImg");
        // (status_ind & 2) ? showImage("heatOnImg") : hideImage("heatOnImg");
        // (status_ind & 4) ? showImage("faultImg") : hideImage("faultImg");
        // (status_ind & 8) ? showImage("limitImg") : hideImage("limitImg");

        // ----- BORDER LOGIC -----
        border.classList.remove("border-solid", "border-flashing", "border-animated-gradient", "no-border");
        //DEMO ONLY
        border.classList.add("border-animated-gradient");
//UNCOMMENT FOR ACTUAL USE
        // if (status_ind & 4) {
        //     // FAULT = flashing
        //     border.classList.add("border-flashing");
        // }
        // else if (status_ind & 2) {
        //     // HEAT ON = gradient animation
        //     border.classList.add("border-animated-gradient");
        // }
        // else if (status_ind & 1) {
        //     // READY = solid green border
        //     border.classList.add("border-solid");
        // }
        // else {
        //     // Default state (no status) = no border (class)
        //     border.classList.add("no-border");
        // }
    }; // end of onmessage

    socket.onerror = function (error) {
        console.log("WebSocket error: " + error);
    };

    socket.onclose = function (event) {
        console.log("WebSocket disconnected. Reconnecting in 3 second(s)...");
        setTimeout(initWebSocket, 3000);
    };
}

/* HOME tab sends a report when the user submits a set_volt (set point) **/
function home_report(value) {
    const data = { set_volt: value };

    postJsonWithHandling('http://192.168.5.102/home-configuration.cgi', data);

    //Update the home page with the user entered value and it will automatically comes to the controller and store in Dstore 
    updateHomePageVisual();
    // *************end debug ******************************* //
}
/* End of HOME tab report **/

/* SYS1 CFG tab sends a report when the user clicks submit  **/
function syscfg_report() {
    const data = {
        start_from: document.getElementById('start_from').value,
        start_mode: document.getElementById('start_mode').value,
        control_from: document.getElementById('control_from').value,
        reset_from: document.getElementById('reset_from').value,
        disp_percent: document.getElementById('disp_percent').value,
        language: document.getElementById('language').value,
        Mov_Avg_Size: document.getElementById('Mov_Avg_Size').value,
        Avg_Algo: document.getElementById('Avg_Algo').value,
    };

    postJsonWithHandling('http://192.168.5.102/system-1-configuration.cgi', data);

    console.log("start_from", document.getElementById('start_from').value);
    console.log("start_mode", document.getElementById('start_mode').value);
    console.log("control_from", document.getElementById('control_from').value);
    console.log("reset_from", document.getElementById('reset_from').value);
    console.log("disp_percent", document.getElementById('disp_percent').value);
    console.log("language", document.getElementById('language').value);
    console.log("Mov_Avg_Size", document.getElementById('Mov_Avg_Size').value);
    console.log("Avg_Algo", document.getElementById('Avg_Algo').value);
    openTab(null, 'Home'); // Switch to the HOME tab after sending the report
}
/* End of SYS1 CFG tab report **/



/* SYS2 CFG tab sends a report when the user clicks submit  **/
function syscfg2_report() {
    console.log("in sys2 report");
    const data = {
        control_mode: document.getElementById('control_mode').value,
        start_freq: document.getElementById('start_freq').value,
        min_freq: document.getElementById('min_freq').value,
        max_freq2: document.getElementById('max_freq2').value,
        xformer_ratio: document.getElementById('xformer_ratio').value,
        cap_corner_freq: document.getElementById('cap_corner_freq').value,
        max_cap_volt: document.getElementById('max_cap_volt').value,
    };

    postJsonWithHandling('http://192.168.5.102/system-2-configuration.cgi', data);

    console.log("control_mode", document.getElementById('control_mode').value);
    console.log("start_freq", document.getElementById('start_freq').value);
    console.log("min_freq", document.getElementById('min_freq').value);
    console.log("max_freq2", document.getElementById('max_freq2').value);
    console.log("xformer_ratio", document.getElementById('xformer_ratio').value);
    console.log("cap_corner_freq", document.getElementById('cap_corner_freq').value);
    console.log("max_cap_volt", document.getElementById('max_cap_volt').value);

    //Update the home page data with the user entered data
    updateHomePageVisual();
    openTab(null, 'Home'); // Switch to the HOME tab after sending the report
}
/* End of SYS2 CFG tab report **/



/* Timer tab (is activated by clicking on time in the HOME tab) sends a report when the user clicks submit  **/
function timer_report() {
    const timerData = {
        timer_ms: document.getElementById('timer_ms').value,
        timer_s: document.getElementById('timer_s').value,
        timer_m: document.getElementById('timer_m').value,
        timer_h: document.getElementById('timer_h').value,
        timer_mode: document.querySelector('input[name="mode"]:checked').value,
    };

    const cycleData = {
        on_cycle_ms: document.getElementById('on_cycle_ms').value,
        on_cycle_s: document.getElementById('on_cycle_s').value,
        on_cycle_m: document.getElementById('on_cycle_m').value,
        on_cycle_h: document.getElementById('on_cycle_h').value,
        off_cycle_ms: document.getElementById('off_cycle_ms').value,
        off_cycle_s: document.getElementById('off_cycle_s').value,
        off_cycle_m: document.getElementById('off_cycle_m').value,
        off_cycle_h: document.getElementById('off_cycle_h').value,
        heat_cycles: document.getElementById('heat_cycles').value,
        timer_mode: document.querySelector('input[name="mode"]:checked').value,
    };

    const counterData = {
        timer_mode: document.querySelector('input[name="mode"]:checked').value,
    }

    const counterOption = document.getElementById('counterId');
    const timerOption = document.getElementById('timerId');
    const cycleOption = document.getElementById('cycleId');

    if (counterOption.checked) {
        postJsonWithHandling('http://192.168.5.102/timer-configuration.cgi', counterData);
    }

    if (timerOption.checked) {
        timer.setTimerMs(timerData.timer_ms);
        timer.setTimerS(timerData.timer_s);
        timer.setTimerM(timerData.timer_m);
        timer.setTimerH(timerData.timer_h);
        timer.setTimerMode(timerData.timer_mode);

        postJsonWithHandling('http://192.168.5.102/timer-configuration.cgi', timerData);
    }

    if (cycleOption.checked) {
        timer.setOnCycleMs(cycleData.on_cycle_ms);
        timer.setOnCycleS(cycleData.on_cycle_s);
        timer.setOnCycleM(cycleData.on_cycle_m);
        timer.setOnCycleH(cycleData.on_cycle_h);

        timer.setOffCycleMs(cycleData.off_cycle_ms);
        timer.setOffCycleS(cycleData.off_cycle_s);
        timer.setOffCycleM(cycleData.off_cycle_m);
        timer.setOffCycleH(cycleData.off_cycle_h);
        timer.setHeatCycles(cycleData.heat_cycles);
        timer.setTimerMode(cycleData.timer_mode);

        postJsonWithHandling('http://192.168.5.102/timer-configuration.cgi', cycleData);
    }

    const timeOption = document.querySelector('input[name="mode"]:checked').value;
    time_mode = timeOption;

    console.log("timer_ms", document.getElementById('timer_ms').value);
    console.log("timer_s", document.getElementById('timer_s').value);
    console.log("timer_m", document.getElementById('timer_m').value);
    console.log("timer_h", document.getElementById('timer_h').value);
    console.log("on_cycle_ms", document.getElementById('on_cycle_ms').value);
    console.log("on_cycle_s", document.getElementById('on_cycle_s').value);
    console.log("on_cycle_m", document.getElementById('on_cycle_m').value);
    console.log("on_cycle_h", document.getElementById('on_cycle_h').value);
    console.log("off_cycle_ms", document.getElementById('off_cycle_ms').value);
    console.log("off_cycle_s", document.getElementById('off_cycle_s').value);
    console.log("off_cycle_m", document.getElementById('off_cycle_m').value);
    console.log("off_cycle_h", document.getElementById('off_cycle_h').value);
    console.log("heat_cycles", document.getElementById('heat_cycles').value);
    console.log("timer_mode", document.querySelector('input[name="mode"]:checked').value);

    openTab(null, 'Home'); // Switch to the HOME tab after sending the report
}
/* End of Timer tab report **/



/* WHD CFG tab sends a report when the user clicks submit  **/
function workheadcfg_report() {
    const data = {
        tap: document.getElementById('tap').value,
        max_v: document.getElementById('max_v').value,
        max_freq: document.getElementById('max_freq').value,
        max_c_v: document.getElementById('max_c_v').value,
    };

    postJsonWithHandling('http://192.168.5.102/workhead-configuration.cgi', data);

    console.log("tap", document.getElementById('tap').value);
    console.log("max_v", document.getElementById('max_v').value);
    console.log("max_freq", document.getElementById('max_freq').value);
    console.log("max_c_v", document.getElementById('max_c_v').value);
    openTab(null, 'Home'); // Switch to the HOME tab after sending the report
}
/* End of WHD CFG tab report **/



/* FAULTS tab sends a report when the user clicks submit  **/
function fault_report() {
    console.log("in fault report");
    const checkboxValue = document.getElementById("myCheckbox").checked ? 1 : 0;
    const data = {
        reset_drivers: checkboxValue,
    };
    postJsonWithHandling('http://192.168.5.102/faults.cgi', data);

    console.log("reset_drivers", checkboxValue);
    openTab(null, 'Home'); // Switch to the HOME tab after sending the report
}
/* End of FAULTS tab report **/




/* Clicking the INTLOCK RST tab sends a report  **/
function intlock_report() {
    const data = { action: 'interlock_reset' };
    postJsonWithHandling('http://192.168.5.102/intlock-reset.cgi', data);
    openTab(null, 'Home'); // Switch to the HOME tab after sending the report

    console.log("data.action: ", data.action);
}
/* End of INTLOCK RST tab report **/



/* Function to show hidden tab content (timer configuration) */
function showHiddeeentab_container() {
    document.getElementById("hiddenTabButton").click();
    document.querySelector('input[name="mode"]:checked').value = 'counter';
}

function showHiddenTab() {
    document.getElementById('hiddenTabButton').style.display = 'block';

    openTab(null, 'HiddenTab');
}
/* End of hidden tab code */

/*
* Function which will update the power and voltage positinos on the GUI
* based on the Control mode value the chnages will occur
*/
function updateHomePageVisual() {

    getRequestHome('http://192.168.5.102/home-configuration.cgi');
    const controlModeValue = document.getElementById('control_mode').value;

    const tankVolts = document.getElementById('tankVolts');
    const setVolt = document.getElementById('set_volt');
    const avgPower = document.getElementById('avgPower');

    const parentContainer = tankVolts.parentNode;

    if (controlModeValue == 1) {
        // Power mode

        parentContainer.insertBefore(avgPower, tankVolts);
        parentContainer.insertBefore(setVolt, tankVolts);
    } else if (controlModeValue == 0) {
        //Voltage mode

        parentContainer.insertBefore(tankVolts, avgPower);
        parentContainer.insertBefore(setVolt, avgPower);
    }
}


/* Send data (typically reports) to the control board ***/
async function postJsonWithHandling(url, data) {

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
    } catch (error) {
        console.error('Error:', error);
    }

}
/* End of code to send data to the control board ***/

async function getRequestTimer(url) {
    try {
        const response = await fetch(url, {
            method: "GET",
            headers: { 'Content-Type': 'application/json' }
        });

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const jsonData = await response.json();
        console.log("Parsed JSON:", jsonData);

        // Define a mapping of expected element IDs and JSON properties
        const fields = ["timer_ms", "timer_s", "timer_m", "timer_h", "on_cycle_ms", "on_cycle_s", "on_cycle_m", "on_cycle_h", "off_cycle_ms", "off_cycle_s", "off_cycle_m", "off_cycle_h", "heat_cycles", "timer_mode"];

        fields.forEach(field => {
            if (field === "timer_mode") {
                document.querySelectorAll('input[name="mode"]').forEach(radio => {
                    if (radio.value === (jsonData[field] ?? "")) {
                        radio.checked = true;
                        time_mode = jsonData[field];
                        radio.dispatchEvent(new Event('change'));
                    }
                })
            }
            const element = document.getElementById(field);
            if (element) {
                element.value = jsonData[field] ?? 0;
                timer[field] = jsonData[field];
            }



        });

    } catch (error) {
        console.error("Fetch or JSON error:", error);
    }
}


async function getRequestHome(url) {

    //if calling this function is 1st time then try to read the sys2cfg page bcoz control mode is in that page only
    if (isFirstTimeEntryDone == false) {
        getRequestSys2CfgHandler('http://192.168.5.102/system-2-configuration.cgi');
    }
    getRequestWrkHdCfgHandler('http://192.168.5.102/workhead-configuration.cgi')
    let jsonData = null;
    try {
        const response = await fetch(url, {
            method: "GET",
            headers: { "Content-Type": "application/json" }
        });

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        jsonData = await response.json();
        console.log("Parsed json", jsonData);
        // Set Volt
        setPoint.setVolt(jsonData.set_volt);
        console.log("GET Request Home - Set Volt: ", jsonData.set_volt);

        const controlModeValue = document.getElementById('control_mode').value;
        if (isFirstTimeEntryDone == false) {
            const tankVolts = document.getElementById('tankVolts');
            const setVolt = document.getElementById('set_volt');
            const avgPower = document.getElementById('avgPower');

            const parentContainer = tankVolts.parentNode;

            if (controlModeValue == 1) {
                // Power mode
                document.getElementById('set_volt').innerHTML = '<span class="large-home-text">' + jsonData.set_volt + " kW" + '</span> <span class="small-home-text">set point</span>';
                parentContainer.insertBefore(avgPower, tankVolts);
                parentContainer.insertBefore(setVolt, tankVolts);
            } else if (controlModeValue == 0) {
                //Voltage mode
                document.getElementById('set_volt').innerHTML = '<span class="large-home-text">' + jsonData.set_volt + " V" + '</span> <span class="small-home-text">set point</span>';
                parentContainer.insertBefore(tankVolts, avgPower);
                parentContainer.insertBefore(setVolt, avgPower);
            }
        }
        else {
            if (controlModeValue == 0) {
                //Voltage mode
                document.getElementById('set_volt').innerHTML = '<span class="large-home-text">' + jsonData.set_volt + " V" + '</span> <span class="small-home-text">set point</span>';
            }
            else if (controlModeValue == 1) {
                // Power mode
                document.getElementById('set_volt').innerHTML = '<span class="large-home-text">' + jsonData.set_volt + " kW" + '</span> <span class="small-home-text">set point</span>';
            }
        }
        isFirstTimeEntryDone = true;

    } catch (error) {
        console.error("Fetch or JSON error:", error);
        return null;
    }
}

async function getRequestSysCfgHandler(url) {
    try {
        const response = await fetch(url, {
            method: "GET",
            headers: { 'Content-Type': 'application/json' }
        });

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const jsonData = await response.json();
        console.log("Parsed JSON:", jsonData);

        // Define a mapping of expected element IDs and JSON properties
        const fields = ["start_from", "start_mode", "control_from", "reset_from", "disp_percent", "language", "Avg_Algo", "Mov_Avg_Size"];

        fields.forEach(field => {
            const element = document.getElementById(field);
            if (element) {
                element.value = jsonData[field] ?? ""; // Use default empty string if property is missing
            }

        });
    } catch (error) {
        console.error("Fetch or JSON error:", error);
    }
}

async function getRequestSys2CfgHandler(url) {
    const response = await fetch(url,
        {
            method: "GET",
            headers:
            {
                'Content-Type': 'application/json',
            },
        })
        .then(response => response.text())
        .then(jsonText => {
            try {
                console.log('Raw Response:', jsonText);
                return jsonText ? JSON.parse(jsonText) : {};
            }
            catch (error) {
                console.log("jSON Parsing Error:", error);
                return {};
            }
        })
        .then(jsonData => {
            console.log("Parsed JSON:", jsonData);
            document.getElementById('control_mode').value = jsonData.control_mode;
            document.getElementById('start_freq').value = jsonData.start_freq;
            document.getElementById('min_freq').value = jsonData.min_freq;
            document.getElementById('max_freq2').value = jsonData.max_freq2;
            document.getElementById('xformer_ratio').value = jsonData.xformer_ratio;
            document.getElementById('cap_corner_freq').value = jsonData.cap_corner_freq;
            document.getElementById('max_cap_volt').value = jsonData.max_cap_volt;
        })
        .catch(error => {
            console.error('Fetch error', error);
        })
}	/* End of  getSys2CfgHandler */

/* Initialize the default tab and WebSocket  */
document.getElementById("defaultOpen").click();
if (!isWebSocketInitialized) {
    initWebSocket();
    isWebSocketInitialized = true;
}
/* End of initialization code */

async function getRequestWrkHdCfgHandler(url) {
    const response = await fetch(url,
        {
            method: "GET",
            headers:
            {
                'Content-Type': 'application/json',
            },
        })
        .then(response => response.text())
        .then(jsonText => {
            try {
                console.log('Raw Response:', jsonText);
                return jsonText ? JSON.parse(jsonText) : {};
            }
            catch (error) {
                console.log("JSON Parsing Error:", error);
                return {};
            }
        })
        .then(jsonData => {
            console.log("Parsed JSON:", jsonData);
            document.getElementById('tap').value = jsonData.tap;
            document.getElementById('max_v').value = jsonData.max_v;
            document.getElementById('max_freq').value = jsonData.max_freq;
            document.getElementById('max_c_v').value = jsonData.max_c_v;

        })
        .catch(error => {
            console.error('Fetch error', error);
        })
}	/* End of work head config get request handler */

async function getRequestFaultsHandler(url) {
    const response = await fetch(url,
        {
            method: "GET",
            headers:
            {
                'Content-Type': 'application/json',
            },
        })
        .then(response => response.text())
        .then(jsonText => {
            try {
                console.log('Raw Response:', jsonText);
                return jsonText ? JSON.parse(jsonText) : {};
            }
            catch (error) {
                console.log("JSON Parsing Error:", error);
                return {};
            }
        })
        .then(jsonData => {
            console.log("Parsed JSON:", jsonData);
            document.getElementById('myCheckbox').value = jsonData.myCheckbox;
        })
        .catch(error => {
            console.error('Fetch error', error);
        })
}	/* End of faults handler */

/* Start of code for timer configuration */
document.querySelectorAll('input[name="mode"]').forEach((radio) => {
    radio.addEventListener('change', function () {
        const timerFields = document.getElementById('timerFields').querySelectorAll('input');
        const cycleFields = document.getElementById('cycleFields').querySelectorAll('input');

        if (this.value === 'counter') {
            disableFields(timerFields);
            disableFields(cycleFields);
        } else if (this.value === 'timer') {
            enableFields(timerFields);
            disableFields(cycleFields);
            document.getElementById('timer_ms').value = timer.getTimerMs();
            document.getElementById('timer_s').value = timer.getTimerS();
            document.getElementById('timer_m').value = timer.getTimerM();
            document.getElementById('timer_h').value = timer.getTimerH();

            console.log("Timer Event: ");
            console.log("Milliseconds:", timer.getTimerMs());
            console.log("Seconds:", timer.getTimerS());
            console.log("Minutes:", timer.getTimerM());
            console.log("Hours:", timer.getTimerH());

        } else if (this.value === 'cycle') {
            disableFields(timerFields);
            enableFields(cycleFields);
            document.getElementById('on_cycle_ms').value = timer.getOnCycleMs();
            document.getElementById('on_cycle_s').value = timer.getOnCycleS();
            document.getElementById('on_cycle_m').value = timer.getOnCycleM();
            document.getElementById('on_cycle_h').value = timer.getOnCycleH();
            document.getElementById('off_cycle_ms').value = timer.getOffCycleMs();
            document.getElementById('off_cycle_s').value = timer.getOffCycleS();
            document.getElementById('off_cycle_m').value = timer.getOffCycleM();
            document.getElementById('off_cycle_h').value = timer.getOffCycleH();
            document.getElementById('heat_cycles').value = timer.getHeatCycles();


            console.log("On Cycle:");
            console.log("  Milliseconds:", timer.getOnCycleMs());
            console.log("  Milliseconds Value:", document.getElementById('on_cycle_ms').value);
            console.log("  Seconds:", timer.getOnCycleS());
            console.log("  Minutes:", timer.getOnCycleM());
            console.log("  Hours:", timer.getOnCycleH());

            console.log("Off Cycle:");
            console.log("  Milliseconds:", timer.getOffCycleMs());
            console.log("  Seconds:", timer.getOffCycleS());
            console.log("  Minutes:", timer.getOffCycleM());
            console.log("  Hours:", timer.getOffCycleH());

            console.log("Heat Cycles:", timer.getHeatCycles());

        }
    });
});

function disableFields(fields) {
    fields.forEach((field) => {
        field.disabled = true;
        field.value = '';
    });
}

function enableFields(fields) {
    fields.forEach((field) => {
        field.disabled = false;
    });
}

function resetForm() {
    document.getElementById('configForm').reset();
    disableFields(document.getElementById('timerFields').querySelectorAll('input'));
    disableFields(document.getElementById('cycleFields').querySelectorAll('input'));
}
/* End of code for timer configuration */



// /* Start of flashing boarder */
// /* !!comment out setFlashInterval function to use the gradiant border instead of the flashing red border */
// let setFlashInterval = setInterval(function () {

//     if (0) {
//         /* Example of activating a flashing red border*/
//         var element = document.getElementById('animated-border');
//         if (animatedBorder.classList.contains("standby_solid")) {
//             animatedBorder.classList.remove("standby_solid");
//             animatedBorder.classList.add("flashing");
//         }
//         else if (animatedBorder.classList.contains("flashing")) {
//             element.classList.toggle('flashing');
//         } else {
//             animatedBorder.classList.add("flashing");
//         }
//     }

//     if (1) {
//         /* Example of activating a solid green border*/
//         var element = document.getElementById('animated-border');
//         if (animatedBorder.classList.contains("flashing")) {
//             animatedBorder.classList.remove("flashing");
//             animatedBorder.classList.add("standby_solid");
//         }
//         else if (animatedBorder.classList.contains("standby_solid")) {
//             ;
//         } else {
//             animatedBorder.classList.add("standby_solid");
//         }
//     }

//     /* when the controller sends heat on / heat off status, use that in place of the simple if(0) and if(1) shown above */

// }, 500); /* flash every 500 msec */
// /* End of flashing border */


/* Change font size for actual volts and actual power */
function VoltageFontSize() {
    var element = document.getElementById("tankVolts");
    var newFontSize = 70;
    element.style.fontSize = newFontSize + "px";

    element = document.getElementById("avgPower");
    newFontSize = 32;
    element.style.fontSize = newFontSize + "px";
}

function PowerFontSize() {
    var element = document.getElementById("tankVolts");
    var newFontSize = 32;
    element.style.fontSize = newFontSize + "px";

    element = document.getElementById("avgPower");
    newFontSize = 70;
    element.style.fontSize = newFontSize + "px";
}

function DefaultFontSize() {
    var element = document.getElementById("tankVolts");
    var newFontSize = 32;
    element.style.fontSize = newFontSize + "px";

    element = document.getElementById("avgPower");
    newFontSize = 32;
    element.style.fontSize = newFontSize + "px";
}
/* End of code to change font size for actual volts and actual power */

// //********** Example to test interlock fault - remove before release
// // ilock_fault = 0; 
// const faultMessages = {
//     0: "",
//     1: "<br>24Vdc that powers the safety circuit is missing. Check J7 pins 1 and 2 on the Control PCB. - ERROR SAFETY_24V_MON<br>",
//     2: "<br>Display E-STOP is open. Check J6 pins 1 and 2 on the Control PCB. - ERROR DISP_ESTOP<br>",
//     3: "<br>Local E-STOP is open. Check J9 pins 1 and 2 on the Control PCB. - ERROR LOCAL_ESTOP<br>",
//     4: "<br>SYSTEM DOOR is open. Check J11 pins 1 and 2 on the Control PCB. - ERROR SYSTEM_DOOR<br>",
//     5: "<br>External E-STOP is open. Check TB1 pins 7-8 and TB3 pins 16-17 on the Customer IO PCB. - ERROR EXT_ESTOP<br>",
//     6: "<br>Workhead interlock is open. Check TB2 pins 7-8 on the Customer IO PCB. - ERROR WHD_ILOCK<br>"
// };

// //ilock_fault = data.ilock_fault;
// let faultMessage = ilock_fault == 0 ? "" : faultMessages[ilock_fault] || "<br>Unknown fault detected. Please check the system.<br>";

// document.getElementById('Faults_text').innerHTML = faultMessage;

// // Only open the Faults tab if there's a fault message (not for ilock_fault 0)
// if (ilock_fault !== 0) {
//     openTab(null, 'Faults');
// }

// //********** End of example

//********** Example to test ilock reset - remove before release	
ilock_reset_req = 0;
if (ilock_reset_req == 0) {
} else if (ilock_reset_req == 1) {
    document.getElementById('Faults_text').innerHTML = "<br>An Interlock reset is required to resume heating<br>";
    openTab(null, 'Faults');
}
//*********** End of example 

//********** Example to test status images - remove before release	
status_ind = 0;
(status_ind & 1) ? showImage("readyImg") : hideImage("readyImg");
(status_ind & 2) ? showImage("heatOnImg") : hideImage("heatOnImg");
(status_ind & 4) ? showImage("faultImg") : hideImage("faultImg");
(status_ind & 8) ? showImage("limitImg") : hideImage("limitImg");
//*********** End of example 


console.log('Running lookup…');
const el = document.getElementById('setPointValue');
console.log('Found element?', el);
if (el) console.log('Text content:', el.textContent);

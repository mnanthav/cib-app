/*===========================================================================
  File: ./client/src/components/Header/SetTheme.jsx
  ---------
  Created on: 2026-01-05
  -------------------------------------------------------------------------
  Desc: Light/Dark theme toggle using React-Bootstrap ToggleButton (radio) 
        component.
        - Uses Bootstrap 5.3 data-bs-theme attribute for theme switching
        - Persists theme in localStorage
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------- IMPORTS
import React, { useState, useEffect } from 'react';
import {
    ButtonGroup,
    ToggleButton,
} from 'react-bootstrap';

const THEMES = [
    { name: "Light", value: "light", icon: "☀️" },
    { name: "Dark", value: "dark", icon: "🌙" },
];
//------------------------------------------------------------- SetThemeMode()
function SetThemeMode() {
    // Get saved theme or default to light
    const [themeMode, setThemeMode] = useState(() => {
        return localStorage.getItem("themeMode") || "light";
    });
    //-------------------------------------------------
    // Apply theme globally + save to localStorage
    useEffect(() => {
        document.documentElement.setAttribute("data-bs-theme", themeMode);
        localStorage.setItem("themeMode", themeMode);
    }, [themeMode]);
    //-------------------------------------------------

  return (
    <ButtonGroup size="md">
        {THEMES.map((t, idx) => (
            <ToggleButton
                key={idx}
                id={`theme-${t.value}`}
                type="radio"
                variant="outline-secondary"
                name="theme"
                value={t.value}
                checked={themeMode === t.value}
                onChange={(e) => setThemeMode(e.currentTarget.value)}
            >
                {t.icon}
            </ToggleButton>
        ))}

    </ButtonGroup>
  );
}
//------------------------------------------------------------- EXPORT SetThemeMode() 
export default SetThemeMode;
//===========================================================================
//-----------------------------
// 
// {/*  */}
/*  */
/* 

*/
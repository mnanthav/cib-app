/*===========================================================================
  File: ./client/src/components/Header/ThemeBtn.js
  -------------------------------------------------------------------------
  Desc: 
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------------
// Imports:
//------------------------------------------------------------------
import React from 'react';
import { useState } from 'react';
import { ButtonGroup, ToggleButton } from 'react-bootstrap';

const themes = [
    { name: 'Light', value: '0'},
    { name: 'Dark', value: '1'}
];
//------------------------------------------------------------------
// [MAIN] ThemeToggleBtn(): 
//------------------------------------------------------------------
function ThemeToggleBtn() {

    const [theme, setTheme] = useState('1');

    const handleChange = (e) => {
        setTheme(e.target.value);
    };
  return (
    <ButtonGroup
        className='me-2'
    >
        {themes.map((theme, index) => (
            <ToggleButton
                key={index}
                id={`theme-${index}`}
                type='radio'
                variant={index % 2 ? 'outline-dark' : 'outline-warning'}
                name='theme'
                value={theme.value}
                isChecked={theme === theme.value}
                onChange={handleChange}
            >
                {theme.name}
            </ToggleButton>
        ))}
    </ButtonGroup>
  );
};
//------------------------------------------------------------------
// Export ThemeToggleBtn():
//------------------------------------------------------------------
export default ThemeToggleBtn;
//===========================================================================

//-----------------------------
// 

// {/*  */}

/*  */

/* 

*/
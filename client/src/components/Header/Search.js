/*===========================================================================
  File: ./client/src/components/Header/Seach.js
  -------------------------------------------------------------------------
  Desc: Search bar
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------------
// Imports:
//------------------------------------------------------------------
import React, { useState } from 'react';
import { Form, InputGroup, Button } from 'react-bootstrap';


//------------------------------------------------------------------
// [MAIN] SearchBar(): 
//------------------------------------------------------------------
function SearchBar() {

  const [query, setQuery] = useState('');

  const onSearch = (e) => {
    e.preventDefault();
    console.log(query);
  };

  return (
    <Form
      className='d-flex me-2' 
      onSubmit={onSearch}
    >
        <InputGroup>
            <Form.Control 
                type="search"
                placeholder="Search something! Maybe C{i}B; knows (:"
                aria-label="Search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            <Button
                type="submit"
                variant="outline-primary"
                className="me-2"
                disabled
            >🔎</Button>
        </InputGroup>
    </Form>
  );
};

//------------------------------------------------------------------
// Export SearchBar():
//------------------------------------------------------------------
export default SearchBar;
//===========================================================================

//-----------------------------
// 

// {/*  */}

/*  */

/* 

*/
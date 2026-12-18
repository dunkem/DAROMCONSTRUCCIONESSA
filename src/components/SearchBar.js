import React from 'react';
import { Form, InputGroup, Button } from 'react-bootstrap';
import { FaSearch, FaTimes } from 'react-icons/fa';

const SearchBar = ({
    onSearch,
    value,
    placeholder = 'Buscar cemento, hierro, ladrillos, Sika, Loma Negra...',
    className = ''
}) => {
    const isControlled = typeof value === 'string';

    const handleChange = (event) => {
        onSearch(event.target.value);
    };

    const handleClear = () => {
        onSearch('');
    };

    const handleSubmit = (event) => {
        event.preventDefault();
    };

    return (
        <Form onSubmit={handleSubmit} className={className} role="search">
            <InputGroup className="shadow-sm rounded-3 overflow-hidden">
                <InputGroup.Text className="bg-white border-end-0">
                    <FaSearch className="text-danger" aria-hidden="true" />
                </InputGroup.Text>

                <Form.Control
                    type="search"
                    placeholder={placeholder}
                    {...(isControlled ? { value } : {})}
                    onChange={handleChange}
                    className={`border-start-0 shadow-none ps-0 ${
                        isControlled && value ? 'border-end-0' : ''
                    }`}
                    aria-label="Buscar materiales gruesos de construcción"
                />

                {isControlled && value && (
                    <Button
                        type="button"
                        variant="light"
                        onClick={handleClear}
                        className="bg-white border border-start-0 text-muted px-3"
                        aria-label="Limpiar búsqueda"
                    >
                        <FaTimes aria-hidden="true" />
                    </Button>
                )}
            </InputGroup>
        </Form>
    );
};

export default SearchBar;
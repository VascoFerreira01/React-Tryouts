function Header(){

    return (<header><h1 className='text-center bg-red-300'>My website</h1>
    
    <nav>
        <ul className= 'list-disc pl-6'>
        <li><a href = '#'>Home</a></li>
        <li><a href = '#'>About</a></li>
        <li><a href = '#'>Services</a></li>
        <li><a href = '#'>Contacts</a></li>
        </ul>
    </nav>
    <hr></hr>
    </header>);
}

export default Header
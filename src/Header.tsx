type HeaderProps = {
  name: string;
  openCount: number;
};

function Header({ name, openCount }: HeaderProps) {
  return (
    <header>
      <h1>Welcome to TaskFlow!</h1>
      <p>Hello {name}, open tasks: {openCount}</p>
    </header>
  );
}

export default Header;

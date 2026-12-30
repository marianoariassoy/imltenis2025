interface HeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
  emoji?: string;
  icon?: React.ReactNode;
}

const Header = ({ title, subtitle, description, emoji, icon }: HeaderProps) => {
  return (
    <header className="flex flex-col items-center justify-center text-center px-4">
      {icon && <div className="text-3xl text-primary">{icon}</div>}
      {emoji && <div className="text-2xl">{emoji}</div>}
      <div className="text-primary">
        <h1 className="font-bold text-lg md:text-xl">{title}</h1>
        {subtitle && (
          <h2 className="font-medium text-lg text-secondary">{subtitle}</h2>
        )}
      </div>
      {description && (
        <div className="font-medium text-secondary">{description}</div>
      )}
    </header>
  );
};

export default Header;

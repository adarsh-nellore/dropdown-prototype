import { Dropdown } from './Dropdown';

export function App() {
  return (
    <div className="min-h-screen w-full bg-default-background">
      <div className="mx-auto flex w-full max-w-[576px] flex-col items-start gap-16 px-6 py-24">
        <div className="flex flex-col items-start">
          <span className="mb-3 text-caption font-caption text-subtext-color">
            Interactive
          </span>
          <Dropdown />
        </div>
      </div>
    </div>
  );
}

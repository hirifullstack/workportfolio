import { techStack } from "../constants/techIcons.ts";

const TechStack = () => {
  return (
    <div id="techstack" className="w-full px-[12%] py-5 scroll-mt-20 items-center">
       <h2 className="text-center text-5xl font-Ovo">Technologies & Tools</h2>  
     
       <div className="flex w-full flex-col lg:flex-row items-center gap-20 justify-between my-20">
       <div className="flex-1">

       <ul className="flex items-center text-center gap-3 sm:gap-5 justify-between">
          {techStack.map(({ name, icon: Icon, color }) => (
                  <li
                    key={name}
                    className="flex flex-col items-center gap-3"
                  >
                    <Icon
                      className="text-4xl transition-transform hover:scale-110"
                      style={{ color }}
                    />
                    <span className="text-sm">{name}</span>
                  </li>
                ))}

          </ul>
      </div>
    </div>
    </div>
  );
};

export default TechStack;
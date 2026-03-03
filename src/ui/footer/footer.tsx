import "./footer.css";
import {
  LinkedIn,
  Github,
  SourceCode
} from "../components/footerSocials";

interface FooterProps {
  theme?: string;
}

const Footer = ({ theme }: FooterProps) => {
  return (
    <div id="footer">
      <div id="footerContent">
        <div>
          <LinkedIn
            link="https://www.linkedin.com/in/gmrowewebdev/"
            dark={theme === "dark" ? true : false}
          />
          <Github
            link="https://github.com/grrowe"
            dark={theme === "dark" ? true : false}
          />
        </div>
        <div>
          <p className="footerText">
            Wanna check out the{" "}
            <a
              href="https://github.com/grrowe/grahamrowe.dev-ts"
              target="_blank"
              rel="noreferrer"
            >
              source code?
            </a>
          </p>
          <SourceCode
            link="https://github.com/grrowe/grahamrowe.dev-ts"
            dark={theme === "dark" ? true : false}
          />
        </div>
      </div>
    </div>
  );
};

export default Footer;

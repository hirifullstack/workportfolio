export default function Footer() {
    return (
        <div className="mt-20">
            <div className="text-center">
                <a href="#!">
                    <img src="/assets/logo.png" alt="" className="w-36 mx-auto mb-2 dark:hidden" />
                    <img src="/assets/logo_dark.png" alt="" className="w-36 mx-auto mb-2 hidden dark:block" />
                </a>

                <div className="w-max flex items-center gap-2 mx-auto">
                    <img src="./assets/mail_icon.png" alt="" className="w-5 dark:hidden" />
                    <img src="./assets/mail_icon_dark.png" alt="" className="w-5 hidden dark:block" />

                    <a href="mailto:contact@prebuiltui.com">karavadarahiriben@gmail.com</a>
                </div>
            </div>
            <div className="text-center sm:flex items-center justify-between border-t border-gray-400 mx-[10%] mt-12 py-3">
                <p>© {new Date().getFullYear()} <a href="home" target="_blank">Hiri Karavadara — Full-Stack Web Developer & WooCommerce Expert.</a> </p>
                <ul className="flex items-center gap-10 justify-center mt-4 sm:mt-0">
                    <li><a href="https://www.malt.com/profile/hiribenkaravadara">Malt</a></li>
                    <li><a href="https://www.linkedin.com/in/hiri-karavadara7/">LinkedIn</a></li>
                    <li><a href="https://www.fiverr.com/hirikaravadra">Fiverr</a></li>
                    <li><a href="https://www.upwork.com/freelancers/~019f4bc72ba6cef16e?mp_source=share">Upwork</a></li>
                    <li><a href="https://useme.com/en/roles/contractor/hirikaravadara,595878/">Useme</a></li>
                    <li><a href="https://www.peopleperhour.com/freelancer/technology-programming/karavadara-senior-full-stack-web-developer-zymqwjqa">PPH</a></li>
                    
                </ul>
            </div>
        </div>
    )
}
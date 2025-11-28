import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from '@/components/ui/navigation-menu'
import { usePathname } from 'next/navigation'

const DesktopMenu = () => {
    const pathname = usePathname()
  return (
    <NavigationMenu className="hidden md:flex">
          <NavigationMenuList className="space-x-2.5">
            <NavigationMenuItem>
              <NavigationMenuLink 
              href="/news"
              className={`link ${pathname === '/news' ? 'bg-red-800 text-white font-semibold' : 'bg-black text-white font-semibold '}`}
              >News</NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger className='bg-black text-white' >Service</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="flex flex-col space-y-2 p-4">
                  <li>
                <NavigationMenuLink>Service One</NavigationMenuLink>
                  </li>
                  <li>
                <NavigationMenuLink>Service Two</NavigationMenuLink>
                  </li>
                  <li>
                <NavigationMenuLink>Service Three</NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
             <NavigationMenuItem>
              <NavigationMenuLink 
              href="/about"
              className={`link ${pathname === '/about' ? 'bg-red-800 text-white font-semibold' : 'bg-black text-white font-semibold '}`}
              >About</NavigationMenuLink>
            </NavigationMenuItem> <NavigationMenuItem>
              <NavigationMenuLink 
              href="/contact"
              className={`link ${pathname === '/contact' ? 'bg-red-800 text-white font-semibold' : 'bg-black text-white font-semibold '}`}
              >Contact</NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
  )
}

export default DesktopMenu

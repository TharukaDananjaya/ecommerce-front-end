import { ModeToggle } from "@/components/ui/theme-toggler";
import { Button } from "@/components/ui/button";
import NavCart from "./nav-cart";
import SearchBox from "./search-box";
import { Separator } from "/components/ui/separator";
import NavCategory from "./nav-category";
import NavCategoryLinks from "./nav-category-links";

const Navbar = () => {
	return (
		<nav className="bg-background text-white py-4">
			<div className="w-full max-w-screen-xl sm:px-0 px-4 mx-auto flex items-center gap-4">
				{/* Logo - Fixed width */}
				<div className="text-lg font-semibold text-foreground whitespace-nowrap">GADget LK</div>

				{/* Search - Flexible width */}
				<div className="flex-1 min-w-0 max-w-xl mx-auto">
					<SearchBox />
				</div>

				{/* Actions - Fixed width */}
				<div className="flex items-center space-x-2 flex-shrink-0">
					<Button size="sm" className="hidden sm:inline-flex">
						Sign In
					</Button>
					<Button size="sm" className="sm:hidden">
						Sign
					</Button>
					<NavCart />
					<ModeToggle />
				</div>
			</div>
			<Separator className="my-3" />
			<div className="w-full max-w-screen-xl sm:px-0 px-4 mx-auto flex items-center gap-4">
				<NavCategory />
                <NavCategoryLinks />
			</div>
		</nav>
	);
};

export default Navbar;

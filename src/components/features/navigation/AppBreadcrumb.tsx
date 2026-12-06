import { Link, useLocation, useParams } from "@tanstack/react-router";
import { api } from "convex/_generated/api";
import type { Id } from "convex/_generated/dataModel";
import { useQuery } from "convex/react";
import { Home } from "lucide-react";
import { Fragment } from "react";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const routeLabels: Record<string, string> = {
	dashboard: "Dashboard",
	flow: "Flow Mode",
	settings: "Settings",
	profile: "Profile",
	appearance: "Appearance",
	notifications: "Notifications",
	prompts: "Prompts",
};

function capitalizeSegment(segment: string): string {
	return segment.charAt(0).toUpperCase() + segment.slice(1).toLowerCase();
}

export function AppBreadcrumb() {
	const location = useLocation();
	const pathSegments = location.pathname.split("/").filter(Boolean);
	const { promptId } = useParams({ strict: false });
	const prompt = useQuery(
		api.prompts.get,
		promptId ? { promptId: promptId as Id<"prompts"> } : "skip",
	);

	function labelFor(segment: string): string {
		if (segment === promptId) {
			return prompt?.name ?? "Prompt";
		}
		return routeLabels[segment] || capitalizeSegment(segment);
	}

	// Build breadcrumb items
	const breadcrumbs = pathSegments.map((segment, index) => {
		const href = `/${pathSegments.slice(0, index + 1).join("/")}`;
		const label = labelFor(segment);
		const isLast = index === pathSegments.length - 1;

		return { href, label, isLast };
	});

	return (
		<Breadcrumb>
			<BreadcrumbList>
				<BreadcrumbItem>
					<BreadcrumbLink asChild>
						<Link to="/dashboard" className="flex items-center gap-1">
							<Home className="h-4 w-4" />
							<span className="sr-only">Home</span>
						</Link>
					</BreadcrumbLink>
				</BreadcrumbItem>

				{breadcrumbs.map((crumb) => (
					<Fragment key={crumb.href}>
						<BreadcrumbSeparator />
						<BreadcrumbItem>
							{crumb.isLast ? (
								<BreadcrumbPage className="max-w-xs truncate">
									{crumb.label}
								</BreadcrumbPage>
							) : (
								<BreadcrumbLink asChild>
									<Link to={crumb.href}>{crumb.label}</Link>
								</BreadcrumbLink>
							)}
						</BreadcrumbItem>
					</Fragment>
				))}
			</BreadcrumbList>
		</Breadcrumb>
	);
}

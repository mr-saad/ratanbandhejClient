import cn from "@/lib/utils/cn";

export default function Container({ children, className, isTop ,...props}) {
	return <div {...props} className={cn("mx-auto p-5 lg:max-w-7xl", isTop && "pt-20", className)}>{children}</div>
}
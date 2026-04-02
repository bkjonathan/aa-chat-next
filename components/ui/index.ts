// ─── Glass Design System ──────────────────────────────────────────────────────
// Phase 2: Custom glassmorphism component library

export { GlassCard, glassCardVariants } from "./glass-card"
export type { GlassCardProps } from "./glass-card"

// ─── Form ─────────────────────────────────────────────────────────────────────

export { Button, buttonVariants } from "./button"
export type { ButtonProps } from "./button"

export { Input, FloatingInput } from "./input"
export type { InputProps, FloatingInputProps } from "./input"

export { Label } from "./label"
export { Checkbox } from "./checkbox"
export { RadioGroup, RadioGroupItem } from "./radio-group"
export { Switch } from "./switch"
export { Toggle, toggleVariants } from "./toggle"
export { ToggleGroup, ToggleGroupItem } from "./toggle-group"
export { Slider } from "./slider"
export { Textarea } from "./textarea"
export { NativeSelect } from "./native-select"
export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator } from "./input-otp"
export { Field, FieldLabel, FieldDescription, FieldMessage } from "./field"
export { InputGroup, InputGroupText } from "./input-group"
export { ButtonGroup } from "./button-group"

// ─── Feedback & Status ────────────────────────────────────────────────────────

export {
  Skeleton,
  SkeletonText,
  SkeletonAvatar,
  SkeletonButton,
  SkeletonCard,
  SkeletonMessage,
} from "./skeleton"
export type { SkeletonProps } from "./skeleton"

export { Badge, badgeVariants } from "./badge"
export type { BadgeProps } from "./badge"

export { Toaster } from "./sonner"

export { Spinner } from "./spinner"
export { Progress } from "./progress"

// ─── Overlay & Popover ────────────────────────────────────────────────────────

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "./dialog"
export type { DialogContentProps } from "./dialog"

export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "./dropdown-menu"

export {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuGroup,
  ContextMenuPortal,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuRadioGroup,
} from "./context-menu"

export {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./tooltip"

export { Popover, PopoverTrigger, PopoverContent, PopoverAnchor } from "./popover"
export { HoverCard, HoverCardTrigger, HoverCardContent } from "./hover-card"
export { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetFooter, SheetTitle, SheetDescription, SheetClose } from "./sheet"
export { Drawer, DrawerTrigger, DrawerContent, DrawerHeader, DrawerFooter, DrawerTitle, DrawerDescription, DrawerClose } from "./drawer"

export {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
} from "./alert-dialog"

// ─── Avatar ───────────────────────────────────────────────────────────────────

export {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarBadge,
  AvatarGroup,
  AvatarGroupCount,
  PresenceRing,
  UserAvatar,
} from "./avatar"
export type { AvatarProps, AvatarFallbackProps, AvatarSize, PresenceStatus, PresenceRingProps, UserAvatarProps } from "./avatar"

// ─── Layout & Containers ─────────────────────────────────────────────────────

export { ScrollArea, ScrollBar } from "./scroll-area"
export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent } from "./card"
export { Separator } from "./separator"
export { AspectRatio } from "./aspect-ratio"
export { Resizable, ResizableHandle, ResizablePanel, ResizablePanelGroup } from "./resizable"

// ─── Navigation ───────────────────────────────────────────────────────────────

export { Tabs, TabsList, TabsTrigger, TabsContent } from "./tabs"
export {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "./accordion"
export { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis } from "./breadcrumb"
export { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationPrevious, PaginationNext, PaginationEllipsis } from "./pagination"
export { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink, NavigationMenuIndicator, NavigationMenuViewport } from "./navigation-menu"
export { Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem, MenubarSeparator, MenubarLabel, MenubarCheckboxItem, MenubarRadioGroup, MenubarRadioItem, MenubarShortcut, MenubarSub, MenubarSubTrigger, MenubarSubContent } from "./menubar"

// ─── Data Display ─────────────────────────────────────────────────────────────

export { Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell, TableCaption } from "./table"
export { Alert, AlertTitle, AlertDescription } from "./alert"
export { Calendar } from "./calendar"
export { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./carousel"
export { Chart, ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "./chart"
export { Empty } from "./empty"

// ─── Misc ─────────────────────────────────────────────────────────────────────

export { Collapsible, CollapsibleTrigger, CollapsibleContent } from "./collapsible"
export { Kbd } from "./kbd"
export { Combobox } from "./combobox"
export { Select, SelectTrigger, SelectContent, SelectItem, SelectGroup, SelectLabel, SelectSeparator, SelectValue, SelectScrollUpButton, SelectScrollDownButton } from "./select"
export { Sidebar } from "./sidebar"
export { Item } from "./item"
export { Direction } from "./direction"

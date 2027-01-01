import * as React from "react";
import { Bell, Search, Shield, Sparkles, Terminal, Zap } from "lucide-react";
import type { ArbsKitTheme } from "@/lib/utils";
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Dialog,
  DropdownMenu,
  Input,
  Pagination,
  Progress,
  RadioGroup,
  Select,
  Skeleton,
  Slider,
  Spinner,
  StatusDot,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  Tooltip,
  useToast,
} from "@/index";

const rows = [
  { id: "UI-01", component: "Button", sources: "HUD + Untitled + shadcn", status: "Merged" },
  { id: "UI-02", component: "Input & Textarea", sources: "HUD + Untitled + shadcn", status: "Merged" },
  { id: "UI-03", component: "Dialog / Modal", sources: "HUD + Untitled + shadcn", status: "Merged" },
  { id: "UI-04", component: "Tabs & Navigation", sources: "HUD + Untitled + shadcn", status: "Merged" },
  { id: "UI-05", component: "Progress & Health", sources: "HUD + Untitled + shadcn", status: "Merged" },
  { id: "UI-06", component: "Table & Pagination", sources: "Untitled + shadcn", status: "Merged" },
];

export function ArbsShowcase() {
  const [kit, setKit] = React.useState<ArbsKitTheme>("hud");
  const [hp, setHp] = React.useState(72);
  const [shields, setShields] = React.useState(true);
  const [autoSave, setAutoSave] = React.useState(true);
  const [mode, setMode] = React.useState("squad");
  const [modalOpen, setModalOpen] = React.useState(false);
  const [page, setPage] = React.useState(1);
  const [callsign, setCallsign] = React.useState("Nova_07");
  const { toast } = useToast();

  const pageSize = 3;
  const totalPages = Math.ceil(rows.length / pageSize);
  const visibleRows = rows.slice((page - 1) * pageSize, page * pageSize);

  return (
    <section className="mx-auto max-w-[1200px] px-4 py-8">
      <Card kit={kit} borderEffect="gradient" className="mb-6">
        <CardHeader className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-1 flex items-center gap-2">
              <Badge kit={kit} variant="default" dot>
                ARBS UI v1.0
              </Badge>
              <Badge kit={kit} variant="purple">
                React 19 + Tailwind v4
              </Badge>
            </div>
            <CardTitle className="text-2xl">Unified React Component Kit</CardTitle>
            <CardDescription>
              Merged components from Glass HUD, Untitled UI React, and shadcn/ui with live theme switching.
            </CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {(["hud", "untitled", "shadcn"] as ArbsKitTheme[]).map((themeOption) => (
              <Button
                key={themeOption}
                kit={themeOption}
                variant={kit === themeOption ? "primary" : "secondary"}
                size="sm"
                onClick={() => {
                  setKit(themeOption);
                  toast({ title: `Switched kit theme to ${themeOption.toUpperCase()}` });
                }}
              >
                {themeOption === "hud" ? "Glass HUD" : themeOption === "untitled" ? "Untitled UI" : "shadcn/ui"}
              </Button>
            ))}
          </div>
        </CardHeader>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* Buttons & Badges */}
        <Card kit={kit}>
          <CardHeader>
            <CardTitle>Merged Buttons & Badges</CardTitle>
            <CardDescription>HUD ripple, Untitled skeuomorphic, and shadcn variants</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-2">
              <Button kit={kit} variant="primary" iconLeading={<Zap className="size-4" />} onClick={() => toast("Deployed!")}>
                Deploy
              </Button>
              <Button kit={kit} variant="secondary" onClick={() => toast("Saved preset")}>
                Secondary
              </Button>
              <Button kit={kit} variant="outline">
                Outline
              </Button>
              <Button kit={kit} variant="destructive" size="sm">
                Abort
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge kit={kit} variant="default" dot>
                Active
              </Badge>
              <Badge kit={kit} variant="pink">
                3 Alerts
              </Badge>
              <Badge kit={kit} variant="success">
                Stable
              </Badge>
              <StatusDot status="online" label="Online" />
            </div>
          </CardContent>
        </Card>

        {/* Controls & Inputs */}
        <Card kit={kit}>
          <CardHeader>
            <CardTitle>Controls & Form Inputs</CardTitle>
            <CardDescription>Unified Switch, Checkbox, Radio, Input & Select</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <Input
              kit={kit}
              label="Pilot Callsign"
              value={callsign}
              onChange={(e) => setCallsign(e.target.value)}
              leadingIcon={<Search className="size-4" />}
              hint="Synced across HUD & React profile"
            />
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Switch kit={kit} checked={shields} onCheckedChange={setShields} label="Shields" />
              <Checkbox kit={kit} checked={autoSave} onCheckedChange={setAutoSave} label="Auto-save" />
            </div>
            <RadioGroup
              kit={kit}
              value={mode}
              onValueChange={setMode}
              options={[
                { value: "solo", label: "Solo" },
                { value: "squad", label: "Squad" },
              ]}
            />
            <Select
              kit={kit}
              label="Region"
              options={[
                { value: "bom", label: "Mumbai (24 ms)" },
                { value: "sin", label: "Singapore (42 ms)" },
                { value: "fra", label: "Frankfurt (118 ms)" },
              ]}
            />
          </CardContent>
        </Card>

        {/* Progress, Health & Loaders */}
        <Card kit={kit}>
          <CardHeader>
            <CardTitle>Telemetry, Progress & Loaders</CardTitle>
            <CardDescription>Segmented health bar, radial ring, spinners & skeletons</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <Slider label="Reactor Output" value={hp} onValueChange={setHp} />
            <Progress kit={kit} value={hp} />
            <Progress kit={kit} value={hp} variant="segmented" healthColors />
            <div className="flex items-center gap-4">
              <Progress kit={kit} value={hp} variant="ring" healthColors />
              <Spinner />
              <Spinner dual />
              <div className="flex flex-1 flex-col gap-2">
                <Skeleton />
                <Skeleton className="w-2/3" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs, Avatar, Tooltip, Dialog & Dropdown */}
        <Card kit={kit}>
          <CardHeader>
            <CardTitle>Navigation, Overlays & Profile</CardTitle>
            <CardDescription>Tabs, Modal Dialog, Dropdown & Tooltip</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Avatar src="assets/emblem.svg" fallback="N7" size="lg" status="online" />
              <div>
                <p className="font-bold text-[#f2f5ff]">{callsign || "Nova_07"}</p>
                <p className="text-xs text-[#aab3d1]">Level 42 • {mode.toUpperCase()} Mode</p>
              </div>
            </div>

            <Tabs kit={kit} defaultValue="overview">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="loadout">Loadout</TabsTrigger>
                <TabsTrigger value="notes">Notes</TabsTrigger>
              </TabsList>
              <TabsContent value="overview">
                <p className="text-sm text-[#aab3d1]">
                  Shields are {shields ? "engaged" : "offline"} with {hp}% integrity.
                </p>
              </TabsContent>
              <TabsContent value="loadout">
                <p className="text-sm text-[#aab3d1]">Plasma Lance Mk.IV • Aegis Core</p>
              </TabsContent>
              <TabsContent value="notes">
                <Textarea kit={kit} placeholder="Mission notes..." />
              </TabsContent>
            </Tabs>

            <div className="flex flex-wrap gap-2">
              <Button kit={kit} size="sm" iconLeading={<Shield className="size-4" />} onClick={() => setModalOpen(true)}>
                Open Modal
              </Button>
              <DropdownMenu
                trigger={
                  <Button kit={kit} variant="secondary" size="sm">
                    Actions ▾
                  </Button>
                }
                items={[
                  { label: "Trigger Toast", onSelect: () => toast({ title: "Notification", description: "Squad invite from Nova", variant: "success" }) },
                  { label: "Reset Output", onSelect: () => setHp(100) },
                ]}
              />
              <Tooltip content="Ping: 24 ms • Optimal">
                <Button kit={kit} variant="outline" size="sm" iconLeading={<Terminal className="size-4" />}>
                  Hover Ping
                </Button>
              </Tooltip>
            </div>
          </CardContent>
          <CardFooter>
            <Button
              kit={kit}
              variant="ghost"
              size="sm"
              iconLeading={<Bell className="size-4" />}
              onClick={() => toast({ title: "System Ready", description: "All 3 UI kits unified.", variant: "default" })}
            >
              Send React Toast
            </Button>
          </CardFooter>
        </Card>

        {/* Data Table & Pagination */}
        <Card kit={kit} className="md:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Merged Component Registry</CardTitle>
                <CardDescription>Untitled UI & shadcn/ui Table + Pagination with Glass HUD styling</CardDescription>
              </div>
              <Sparkles className="size-5 text-[#7df4ff]" />
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Component</TableHead>
                  <TableHead>Merged From</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {visibleRows.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="font-mono text-xs text-[#7df4ff]">{r.id}</TableCell>
                    <TableCell className="font-semibold">{r.component}</TableCell>
                    <TableCell className="text-[#aab3d1]">{r.sources}</TableCell>
                    <TableCell>
                      <Badge kit={kit} variant="success" dot>
                        {r.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#aab3d1]">
                Page {page} of {totalPages}
              </span>
              <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
            </div>
          </CardContent>
        </Card>
      </div>

      <Dialog
        open={modalOpen}
        onOpenChange={setModalOpen}
        kit={kit}
        title="ARBS UI Mission Briefing"
        description="This unified Dialog merges Glass HUD <dialog>, Untitled UI Modal, and shadcn Dialog."
        footer={
          <>
            <Button kit={kit} variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button
              kit={kit}
              onClick={() => {
                setModalOpen(false);
                toast({ title: "Confirmed", description: "Mission parameters locked.", variant: "success" });
              }}
            >
              Confirm
            </Button>
          </>
        }
      >
        <p>Current theme preset: <strong className="text-[#7df4ff]">{kit.toUpperCase()}</strong></p>
      </Dialog>
    </section>
  );
}

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { SquareCheckBig } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'User Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Disaster Reports',
        href: '/residentuser/disaster-reports',
    },
];

interface DisasterReport {
    id: number;
    disaster_type: string;
    description: string;
    location: string;
    occurred_at: string;
    status: string;
    created_at: string;
    resolved_at: string | null;
}

interface PageProps {
    disasterReports: DisasterReport[];
    flash?: {
        message?: string;
    };
}

export default function Index() {
    const { disasterReports, flash } = usePage().props as PageProps;

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'pending':
                return {
                    className: 'bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800',
                    icon: '⏳',
                    label: 'Pending',
                };
            case 'in-progress':
                return {
                    className: 'bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800',
                    icon: '🔄',
                    label: 'In Progress',
                };
            case 'resolved':
                return {
                    className:
                        'bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800',
                    icon: '✅',
                    label: 'Resolved',
                };
            default:
                return {
                    className: 'bg-gray-50 text-gray-700 border border-gray-200 dark:bg-gray-900/20 dark:text-gray-400 dark:border-gray-800',
                    icon: '❓',
                    label: 'Unknown',
                };
        }
    };

    const formatDateTime = (dateString: string) => {
        const date = new Date(dateString);
        return {
            date: date.toLocaleDateString(),
            time: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
    };

    const renderActionButtons = (disasterReport: DisasterReport) => {
        if (disasterReport.status === 'pending') {
            return (
                <div className="flex flex-col gap-2 sm:flex-row">
                    <Link href={route('disaster-reports.edit', disasterReport.id)}>
                        <Button size="sm" variant="outline" className="w-full sm:w-auto">
                            Edit
                        </Button>
                    </Link>
                    <Link
                        href={route('disaster-reports.destroy', disasterReport.id)}
                        method="delete"
                        as="button"
                        onClick={(e) => {
                            if (!confirm('Are you sure you want to delete this?')) {
                                e.preventDefault();
                            }
                        }}
                    >
                        <Button className="w-full bg-red-500 hover:bg-red-700 sm:w-auto" size="sm" variant="destructive">
                            Delete
                        </Button>
                    </Link>
                </div>
            );
        }

        if (disasterReport.status === 'in-progress' || disasterReport.status === 'resolved') {
            return <span className="text-sm text-gray-500">{disasterReport.status === 'resolved' ? 'Completed' : 'In Progress'}</span>;
        }

        return null;
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Disaster Report" />

            {/* Success Message */}
            <div className="m-4">
                {flash?.message && (
                    <Alert>
                        <SquareCheckBig />
                        <AlertTitle>Notification!</AlertTitle>
                        <AlertDescription>{flash.message}</AlertDescription>
                    </Alert>
                )}
            </div>

            <div className="m-4 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <h1 className="text-2xl font-bold">My Disaster Reports</h1>
                <Link href={route('disaster-reports.create')}>
                    <Button className="w-full sm:w-auto">Add Disaster Report</Button>
                </Link>
            </div>

            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="relative min-h-[50vh] flex-1 rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                    {disasterReports.length > 0 ? (
                        <>
                            {/* Desktop Table View - Hidden on mobile */}
                            <div className="relative hidden overflow-x-auto shadow-md sm:rounded-lg lg:block">
                                <table className="w-full text-left text-sm text-gray-500 rtl:text-right dark:text-gray-400">
                                    <thead className="bg-gray-50 text-xs text-gray-700 uppercase dark:bg-gray-700 dark:text-gray-400">
                                        <tr>
                                            <th scope="col" className="px-6 py-3">
                                                Disaster Type
                                            </th>
                                            <th scope="col" className="px-6 py-3">
                                                Description
                                            </th>
                                            <th scope="col" className="px-6 py-3">
                                                Location
                                            </th>
                                            <th scope="col" className="px-6 py-3">
                                                Occurred
                                            </th>
                                            <th scope="col" className="px-6 py-3">
                                                Status
                                            </th>
                                            <th scope="col" className="px-6 py-3">
                                                Date Reported
                                            </th>
                                            <th scope="col" className="px-6 py-3">
                                                Date Resolved
                                            </th>
                                            <th scope="col" className="px-6 py-3">
                                                Action
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {disasterReports.map((disasterReport) => {
                                            const reportedDateTime = formatDateTime(disasterReport.created_at);
                                            const occurredDateTime = formatDateTime(disasterReport.occurred_at);
                                            const resolvedDateTime = disasterReport.resolved_at ? formatDateTime(disasterReport.resolved_at) : null;

                                            return (
                                                <tr
                                                    key={disasterReport.id}
                                                    className="border-b border-gray-200 odd:bg-white even:bg-gray-50 dark:border-gray-700 odd:dark:bg-gray-900 even:dark:bg-gray-800"
                                                >
                                                    <th scope="row" className="px-6 py-4 font-medium whitespace-nowrap text-gray-900 dark:text-white">
                                                        {disasterReport.disaster_type}
                                                    </th>
                                                    <td className="max-w-xs px-6 py-4">
                                                        <div className="truncate" title={disasterReport.description}>
                                                            {disasterReport.description}
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">{disasterReport.location}</td>
                                                    <td className="px-6 py-4">
                                                        <div className="text-sm">
                                                            <div className="font-medium">{occurredDateTime.date}</div>
                                                            <div className="text-xs text-gray-500">{occurredDateTime.time}</div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center justify-start">
                                                            <span
                                                                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${getStatusBadge(disasterReport.status).className}`}
                                                            >
                                                                <span className="text-sm" role="img" aria-hidden="true">
                                                                    {getStatusBadge(disasterReport.status).icon}
                                                                </span>
                                                                <span className="hidden sm:inline">
                                                                    {getStatusBadge(disasterReport.status).label}
                                                                </span>
                                                                <span className="sm:hidden">
                                                                    {getStatusBadge(disasterReport.status).label.split(' ')[0]}
                                                                </span>
                                                            </span>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="text-sm">
                                                            <div className="font-medium">{reportedDateTime.date}</div>
                                                            <div className="text-xs text-gray-500">{reportedDateTime.time}</div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        {resolvedDateTime ? (
                                                            <div className="text-sm">
                                                                <div className="font-medium text-green-700 dark:text-green-400">
                                                                    {resolvedDateTime.date}
                                                                </div>
                                                                <div className="text-xs text-green-600 dark:text-green-500">
                                                                    {resolvedDateTime.time}
                                                                </div>
                                                            </div>
                                                        ) : (
                                                            <span className="text-sm text-gray-400">Not resolved</span>
                                                        )}
                                                    </td>
                                                    <td className="space-x-2 px-6 py-4">{renderActionButtons(disasterReport)}</td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>

                            {/* Mobile Card View - Hidden on desktop */}
                            <div className="space-y-4 p-4 lg:hidden">
                                {disasterReports.map((disasterReport) => {
                                    const reportedDateTime = formatDateTime(disasterReport.created_at);
                                    const occurredDateTime = formatDateTime(disasterReport.occurred_at);
                                    const resolvedDateTime = disasterReport.resolved_at ? formatDateTime(disasterReport.resolved_at) : null;

                                    return (
                                        <div
                                            key={disasterReport.id}
                                            className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900"
                                        >
                                            {/* Header with Type and Status */}
                                            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                                <div className="flex-1">
                                                    <h3 className="text-lg leading-tight font-semibold text-gray-900 dark:text-white">
                                                        {disasterReport.disaster_type}
                                                    </h3>
                                                </div>
                                                <div className="flex-shrink-0">
                                                    <span
                                                        className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${getStatusBadge(disasterReport.status).className}`}
                                                    >
                                                        <span
                                                            className="text-base"
                                                            role="img"
                                                            aria-label={`Status: ${getStatusBadge(disasterReport.status).label}`}
                                                        >
                                                            {getStatusBadge(disasterReport.status).icon}
                                                        </span>
                                                        <span className="font-semibold">{getStatusBadge(disasterReport.status).label}</span>
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Description */}
                                            <div className="mb-4">
                                                <div className="rounded-lg bg-gray-50 p-3 dark:bg-gray-800/50">
                                                    <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                                                        {disasterReport.description}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Details Grid */}
                                            <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                                <div className="rounded-lg border border-gray-100 bg-white p-3 dark:border-gray-700 dark:bg-gray-800">
                                                    <dt className="mb-1 text-xs font-medium tracking-wide text-gray-500 uppercase dark:text-gray-400">
                                                        📍 Location
                                                    </dt>
                                                    <dd className="text-sm font-medium text-gray-900 dark:text-white">{disasterReport.location}</dd>
                                                </div>

                                                <div className="rounded-lg border border-gray-100 bg-white p-3 dark:border-gray-700 dark:bg-gray-800">
                                                    <dt className="mb-1 text-xs font-medium tracking-wide text-gray-500 uppercase dark:text-gray-400">
                                                        🕒 Occurred
                                                    </dt>
                                                    <dd className="text-sm font-medium text-gray-900 dark:text-white">
                                                        <div>{occurredDateTime.date}</div>
                                                        <div className="text-xs font-normal text-gray-500">{occurredDateTime.time}</div>
                                                    </dd>
                                                </div>

                                                <div className="rounded-lg border border-gray-100 bg-white p-3 dark:border-gray-700 dark:bg-gray-800">
                                                    <dt className="mb-1 text-xs font-medium tracking-wide text-gray-500 uppercase dark:text-gray-400">
                                                        📝 Reported
                                                    </dt>
                                                    <dd className="text-sm font-medium text-gray-900 dark:text-white">
                                                        <div>{reportedDateTime.date}</div>
                                                        <div className="text-xs font-normal text-gray-500">{reportedDateTime.time}</div>
                                                    </dd>
                                                </div>

                                                <div className="rounded-lg border border-gray-100 bg-white p-3 dark:border-gray-700 dark:bg-gray-800">
                                                    <dt className="mb-1 text-xs font-medium tracking-wide text-gray-500 uppercase dark:text-gray-400">
                                                        {resolvedDateTime ? '✅' : '⏱️'} Resolved
                                                    </dt>
                                                    <dd className="text-sm font-medium">
                                                        {resolvedDateTime ? (
                                                            <div>
                                                                <div className="text-emerald-700 dark:text-emerald-400">{resolvedDateTime.date}</div>
                                                                <div className="text-xs font-normal text-emerald-600 dark:text-emerald-500">
                                                                    {resolvedDateTime.time}
                                                                </div>
                                                            </div>
                                                        ) : (
                                                            <span className="text-gray-400">Not resolved yet</span>
                                                        )}
                                                    </dd>
                                                </div>
                                            </div>

                                            {/* Actions */}
                                            <div className="border-t border-gray-200 pt-3 dark:border-gray-700">
                                                {renderActionButtons(disasterReport)}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </>
                    ) : (
                        <div className="flex h-64 items-center justify-center">
                            <div className="text-center">
                                <div className="mb-2 text-gray-400">
                                    <SquareCheckBig size={48} className="mx-auto" />
                                </div>
                                <p className="text-gray-500 dark:text-gray-400">No disaster reports submitted yet.</p>
                                <Link href={route('disaster-reports.create')} className="mt-4 inline-block">
                                    <Button>Create Your First Report</Button>
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}

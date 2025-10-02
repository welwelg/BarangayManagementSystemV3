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
        title: 'Complaints',
        href: '/user/complaints',
    },
];

interface Complaint {
    id: number;
    title: string;
    description: string;
    status: string;
    created_at: string;
    resolved_at: string | null;
}

interface PageProps {
    complaints: Complaint[];
    flash?: {
        message?: string;
    };
}

export default function Index() {
    const { complaints, flash } = usePage().props as PageProps;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="My Complaints" />
            {/*  Success Message */}
            <div className="m-4">
                {flash?.message && (
                    <Alert>
                        <SquareCheckBig />
                        <AlertTitle>Notification!</AlertTitle>
                        <AlertDescription>{flash.message}</AlertDescription>
                    </Alert>
                )}
            </div>

            <div className="m-4 flex items-center justify-between">
                <h1 className="text-2xl font-bold">My Complaints</h1>
                <Link href={route('complaints.create')}>
                    <Button>New Complaint</Button>
                </Link>
            </div>

            <div className="relative m-4 overflow-x-auto shadow-md sm:rounded-lg">
                <table className="w-full text-left text-sm text-gray-500 rtl:text-right dark:text-gray-400">
                    <thead className="bg-gray-50 text-xs text-gray-700 uppercase dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">
                                Title
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Description
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Status
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Date Created
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Date Resolved
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {complaints.length > 0 ? (
                            complaints.map((complaint, index) => (
                                <tr key={complaint.id} className={index % 2 === 0 ? 'bg-white dark:bg-gray-900' : 'bg-gray-50 dark:bg-gray-800'}>
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{complaint.title}</td>
                                    <td className="px-6 py-4">{complaint.description}</td>
                                    <td className="px-6 py-4">
                                        <span
                                            className={`rounded px-2 py-1 text-white ${
                                                complaint.status.toLowerCase() === 'resolved'
                                                    ? 'bg-green-500'
                                                    : complaint.status.toLowerCase() === 'pending'
                                                      ? 'bg-yellow-500'
                                                      : 'bg-gray-500'
                                            }`}
                                        >
                                            {complaint.status.charAt(0).toUpperCase() + complaint.status.slice(1)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">{new Date(complaint.created_at).toLocaleDateString()}</td>
                                    <td className="px-6 py-4">
                                        {complaint.resolved_at ? new Date(complaint.resolved_at).toLocaleDateString() : '—'}
                                    </td>
                                    <td className="mt-4 flex gap-2 px-6 py-4">
                                        <Link href={route('complaints.edit', complaint.id)}>
                                            <Button size="sm" variant="outline">
                                                Edit
                                            </Button>
                                        </Link>
                                        <Link
                                            href={route('complaints.destroy', complaint.id)}
                                            method="delete"
                                            as="button"
                                            onClick={(e) => {
                                                if (!confirm('Are you sure you want to delete this?')) {
                                                    e.preventDefault();
                                                }
                                            }}
                                        >
                                            <Button className="bg-red-500 hover:bg-red-700" size="sm" variant="destructive">
                                                Delete
                                            </Button>
                                        </Link>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={6} className="px-6 py-4 text-center">
                                    No complaints submitted yet.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </AppLayout>
    );
}

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm, usePage } from '@inertiajs/react'; // Fixed: Added usePage import

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Edit Disaster Report',
        href: '/residentuser/disaster-reports/edit',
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
}

interface PageProps {
    disasterReport: DisasterReport;
}

export default function Edit() {
    const { disasterReport } = usePage<PageProps>().props;

    const { data, setData, put, processing, errors } = useForm({
        disaster_type: disasterReport.disaster_type || '',
        description: disasterReport.description || '',
        location: disasterReport.location || '',
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        put(route('disaster-reports.update', disasterReport.id));
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit Disaster Report" />
            <div className="p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Edit Disaster Report</h1>
                    <Link href={route('disaster-reports.index')}>
                        <Button variant="outline" className="m-2 bg-red-500 hover:bg-red-600">
                            Back
                        </Button>
                    </Link>
                </div>

                <Card className="mx-auto max-w-lg p-4">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="mb-1 block font-medium">Disaster Type</label>
                            <Select value={data.disaster_type} onValueChange={(value) => setData('disaster_type', value)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select disaster type" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Flood">Flood</SelectItem>
                                    <SelectItem value="Fire">Fire</SelectItem>
                                    <SelectItem value="Earthquake">Earthquake</SelectItem>
                                    <SelectItem value="Typhoon">Typhoon</SelectItem>
                                    <SelectItem value="Landslide">Landslide</SelectItem>
                                    <SelectItem value="Storm">Storm</SelectItem>
                                    <SelectItem value="Other">Other</SelectItem>
                                </SelectContent>
                            </Select>
                            {errors.disaster_type && <p className="text-sm text-red-500">{errors.disaster_type}</p>}
                        </div>

                        <div>
                            <label className="mb-1 block font-medium">Description</label>
                            <Textarea
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                placeholder="Describe the disaster incident in detail..."
                                rows={4}
                            />
                            {errors.description && <p className="text-sm text-red-500">{errors.description}</p>}
                        </div>

                        <div>
                            <label className="mb-1 block font-medium">Location</label>
                            <Input
                                type="text"
                                value={data.location}
                                onChange={(e) => setData('location', e.target.value)}
                                placeholder="Enter specific location or address"
                            />
                            {errors.location && <p className="text-sm text-red-500">{errors.location}</p>}
                        </div>

                        <div className="flex space-x-4">
                            <Button type="submit" disabled={processing}>
                                {processing ? 'Updating...' : 'Update Report'}
                            </Button>
                            <Link href={route('disaster-reports.index')}>
                                <Button type="button" variant="outline">
                                    Cancel
                                </Button>
                            </Link>
                        </div>
                    </form>
                </Card>
            </div>
        </AppLayout>
    );
}

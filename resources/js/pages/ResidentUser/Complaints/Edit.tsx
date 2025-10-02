import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { route } from 'ziggy-js';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Edit Complaint',
        href: '/user/complaints/edit',
    },
];

export default function Edit() {
    const { complaint } = usePage().props as {
        complaint: { id: number; title: string; description: string };
    };
    const { data, setData, put, processing, errors } = useForm({
        title: complaint.title || '',
        description: complaint.description || '',
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        put(route('complaints.update', complaint.id));
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit Complaint" />

            <div className="p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Edit Complaint</h1>
                    <Link href={route('complaints.index')}>
                        <Button variant="outline" className="m-2 bg-red-500 hover:bg-red-600">
                            Back
                        </Button>
                    </Link>
                </div>

                <Card className="mx-auto max-w-lg">
                    <form onSubmit={handleSubmit}>
                        <CardContent className="space-y-6 p-6">
                            <div className="grid gap-2">
                                <Label htmlFor="title">Complaint Title</Label>
                                <Input
                                    id="title"
                                    type="text"
                                    placeholder="e.g. Noise, Illegal Parking"
                                    value={data.title}
                                    onChange={(e) => setData('title', e.target.value)}
                                    required
                                />
                                {errors.title && <span className="text-sm text-red-500">{errors.title}</span>}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                    id="description"
                                    placeholder="Complaint details / Location / Time"
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    required
                                />
                                {errors.description && <span className="text-sm text-red-500">{errors.description}</span>}
                            </div>
                        </CardContent>

                        <CardFooter className="gap-2">
                            <Button type="submit" disabled={processing}>
                                {processing ? 'Updating...' : 'Update Complaint'}
                            </Button>
                        </CardFooter>
                    </form>
                </Card>
            </div>
        </AppLayout>
    );
}

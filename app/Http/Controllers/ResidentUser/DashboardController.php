<?php
namespace App\Http\Controllers\ResidentUser;

use App\Http\Controllers\Controller;
use App\Models\Admin\Announcements;
use App\Models\Admin\Resident;
use App\Models\DisasterReport;
use App\Models\ResidentUser\Complaint;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $stats = $this->getAdvancedStats();

        return Inertia::render('ResidentUser/Dashboard', [
            'stats' => $stats,
        ]);
    }

    private function getAdvancedStats()
    {
        return [
            'total_residents'          => Resident::count(),
            'male_residents'           => Resident::where('gender', 'male')->count(),
            'female_residents'         => Resident::where('gender', 'female')->count(),

            // total zones (lahat)
            'total_zones'              => $totalZones = Resident::select('zone')->distinct()->count(),

            // first 5 zones lang
            'residents_by_zone'        => Resident::selectRaw('zone, COUNT(*) as count')
                ->groupBy('zone')
                ->orderBy('zone', 'asc') // depende kung gusto mo A-Z
                ->take(5)
                ->pluck('count', 'zone'),

            'average_age'              => round(Resident::avg('age'), 1),
            'total_announcements'      => Announcements::count(),
            'latest_announcements'     => Announcements::latest()->take(4)->get(),
            'pending_complaints'       => Complaint::where('status', 'pending')->count(),
            'pending_disaster_reports' => DisasterReport::where('status', 'pending')->count(),

            'recent_activities'        => $this->getRecentActivities(),
        ];
    }

    private function getRecentActivities()
    {
        $activities = [];

        // Last 2 residents
        $recentResidents = Resident::latest()
            ->take(2)
            ->get(['first_name', 'last_name', 'created_at']);

        foreach ($recentResidents as $resident) {
            $activities[] = [
                'title'       => 'New Resident Added',
                'description' => $resident->first_name . ' ' . $resident->last_name . ' was added to the resident of Barangay Rizal.',
                'time'        => $resident->created_at->diffForHumans(),
            ];
        }

        // Latest disaster reports
        $recentDisasterReports = DisasterReport::with('user')
            ->latest()
            ->take(3)
            ->get(['disaster_type', 'status', 'created_at', 'user_id']);

        foreach ($recentDisasterReports as $report) {
            $activities[] = [
                'title'       => 'New Disaster Report',
                'description' => ucfirst($report->disaster_type) . ' reported - Status: ' . ucfirst($report->status),
                'time'        => $report->created_at->diffForHumans(),
            ];
        }

        // Sort by most recent (if needed)
        usort($activities, function ($a, $b) {
            return strcmp($b['time'], $a['time']);
        });

        return array_slice($activities, 0, 10);
    }

}

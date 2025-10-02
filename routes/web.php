<?php

use App\Http\Controllers\RoleController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Pest\Plugins\Only;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    //user route
    Route::resource('users', UserController::class)
        ->only(['create', 'store'])->middleware('permission:users.create');
    Route::resource('users', UserController::class)
        ->only(['edit', 'update'])->middleware('permission:users.edit');
    Route::resource('users', UserController::class)
        ->only(['destroy'])->middleware('permission:users.delete');
    Route::resource('users', UserController::class)
        ->only(['index', 'show'])->middleware('permission:users.view|users.create|users.edit|users.delete');

    // roles route: only superadmin can create/edit/update/delete; admins can view
    Route::resource('roles', RoleController::class)
        ->only(['create', 'store'])
        ->middleware('role:superadmin');
    Route::resource('roles', RoleController::class)
        ->only(['edit', 'update'])
        ->middleware('role:superadmin');
    Route::resource('roles', RoleController::class)
        ->only(['destroy'])
        ->middleware('role:superadmin');
    Route::resource('roles', RoleController::class)
        ->only(['index', 'show'])
        ->middleware('permission:roles.view');

    // Super Admin Dashboard
    Route::middleware(['auth', 'role:superadmin'])->group(function () {
        Route::get('/superadmin/dashboard', fn() => Inertia::render('SuperAdmin/Dashboard'));
    });

    // Barangay Admin Dashboard (allow admin and superadmin)
    Route::middleware(['auth', 'role:admin|superadmin'])->group(function () {
        Route::get('/admin/dashboard', [App\Http\Controllers\Admin\DashboardController::class, 'index'])->name('admin.dashboard');

        Route::resource('/admin/residents', App\Http\Controllers\Admin\ResidentController::class, [
            'names' => [
                'index'   => 'admin.residents.index',
                'create'  => 'admin.residents.create',
                'store'   => 'admin.residents.store',
                'edit'    => 'admin.residents.edit',
                'update'  => 'admin.residents.update',
                'destroy' => 'admin.residents.destroy',
            ]]);
        Route::resource('/admin/announcements', App\Http\Controllers\Admin\AnnouncementController::class);

        Route::resource('/admin/complaints', App\Http\Controllers\Admin\ComplaintController::class);
        Route::get('/admin/complaints', [App\Http\Controllers\Admin\ComplaintController::class, 'index'])->name('complaints.index');
        Route::put('/admin/complaints/{complaint}/assign', [App\Http\Controllers\Admin\ComplaintController::class, 'assign'])->name('complaints.assign');
        Route::put('/admin/complaints/{complaint}/resolve', [App\Http\Controllers\Admin\ComplaintController::class, 'resolve'])->name('complaints.resolve');

        Route::resource('/admin/disaster-reports', App\Http\Controllers\Admin\DisasterReportController::class, [
            'names' => [
                'index'   => 'admin.disaster-reports.index',
                'create'  => 'admin.disaster-reports.create',
                'store'   => 'admin.disaster-reports.store',
                'show'    => 'admin.disaster-reports.show',
                'edit'    => 'admin.disaster-reports.edit',
                'update'  => 'admin.disaster-reports.update',
                'destroy' => 'admin.disaster-reports.destroy',
            ],
        ]);

// Fix: Add proper route name with admin prefix
        Route::post('/admin/disaster-reports/{id}/resolve', [App\Http\Controllers\Admin\DisasterReportController::class, 'resolve'])
            ->name('admin.disaster-reports.resolve');

    });

// ResidentUser Dashboard
    Route::middleware(['auth', 'role:user'])->group(function () {
        Route::get('/residentuser/dashboard', [App\Http\Controllers\ResidentUser\DashboardController::class, 'index'])->name('residentuser.dashboard');
        Route::get('/residentuser/announcements', [App\Http\Controllers\ResidentUser\AnnouncementController::class, 'index'])->name('residentuser.announcements');

        Route::resource('/residentuser/requests', App\Http\Controllers\ResidentUser\RequestController::class);

        Route::resource('/residentuser/complaints', App\Http\Controllers\ResidentUser\ComplaintController::class);
        Route::get('/residentuser/complaints', [App\Http\Controllers\ResidentUser\ComplaintController::class, 'index'])->name('complaints.index');
        Route::post('/residentuser/complaints', [App\Http\Controllers\ResidentUser\ComplaintController::class, 'store'])->name('complaints.store');

        Route::resource('residentuser/disaster-reports', App\Http\Controllers\ResidentUser\DisasterReportController::class);

    });

});

//User
Route::middleware(['auth', 'role:user'])->group(function () {
    Route::get('/user', function () {
        return Inertia::render('User/Dashboard');
    });
});

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';

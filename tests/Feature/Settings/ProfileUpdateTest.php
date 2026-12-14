<?php

namespace Tests\Feature\Settings;

use Tests\LibraryTestCase;

class ProfileUpdateTest extends LibraryTestCase
{
    public function test_starter_account_endpoint_is_unavailable(): void
    {
        $this->patch('/settings/profile')->assertNotFound();
        $this->actingAs($this->admin)->patch('/settings/profile')->assertNotFound();
    }
}

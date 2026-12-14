<?php

namespace Tests\Feature\Settings;

use Tests\LibraryTestCase;

class PasswordUpdateTest extends LibraryTestCase
{
    public function test_starter_account_endpoint_is_unavailable(): void
    {
        $this->put('/settings/password')->assertNotFound();
        $this->actingAs($this->admin)->put('/settings/password')->assertNotFound();
    }
}
